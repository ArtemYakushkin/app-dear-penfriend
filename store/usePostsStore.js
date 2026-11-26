import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { create } from 'zustand';
import { db } from '../service/firebase';
import { handleLikePost } from '../service/likePostService';
import { loadAuthors } from '../service/loadAuthorService';
import { fetchSavedPosts, savePostApi } from '../service/savedPosts';
import { showErrorToast, showInfoToast } from '../utils/showToasts';

export const usePostsStore = create((set, get) => ({
	posts: [],
	filteredPosts: [],
	authors: {},
	likesState: {},
	savedMap: {},
	isLoading: true,
	viewMode: 'grid', // Заменено с localStorage для React Native
	visibleCount: 6,
	postsPerPage: 6,

	// ===================== INIT POSTS =====================
	init: async () => {
		set({ isLoading: true });
		try {
			const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
			const snap = await getDocs(q);
			const posts = snap.docs.map((d) => ({
				id: d.id,
				...d.data(),
			}));

			const authors = await loadAuthors(posts, {});

			set({
				posts,
				filteredPosts: posts,
				authors,
				isLoading: false,
				visibleCount: 6,
			});

			// После загрузки постов, инициируем лайки и сохранённые посты
			get().initUserState();
		} catch (e) {
			console.error('Error fetching posts', e);
			set({ isLoading: false });
		}
	},

	getPostById: async (postId) => {
		const ref = doc(db, 'posts', postId);
		const snap = await getDoc(ref);

		if (!snap.exists()) return null;

		return {
			id: snap.id,
			...snap.data(),
		};
	},

	loadAuthorById: async (uid) => {
		const { authors } = get();

		if (authors[uid]) return authors[uid];

		const ref = doc(db, 'users', uid);
		const snap = await getDoc(ref);

		if (!snap.exists()) return null;

		const author = { uid, ...snap.data() };

		set({
			authors: {
				...authors,
				[uid]: author,
			},
		});

		return author;
	},

	// ===================== INIT USER STATE (LIKES + SAVED) =====================
	initUserState: () => {
		const auth = getAuth();
		onAuthStateChanged(auth, async (user) => {
			const { posts } = get();
			if (!posts.length) return;

			const likesState = {};
			posts.forEach((post) => {
				likesState[post.id] = {
					liked: user ? post.likes?.includes(user.uid) : false,
					likesCount: post.likes?.length || 0,
				};
			});

			let savedMap = {};
			if (user) {
				try {
					const saved = await fetchSavedPosts(user.uid);
					saved.forEach((id) => {
						savedMap[id] = true;
					});
				} catch (e) {
					console.error('Error loading saved posts', e);
				}
			}

			set({ likesState, savedMap });
		});
	},

	// ===================== LIKE =====================
	handleLike: async (postId, setModalOpenId) => {
		const user = getAuth().currentUser;
		await handleLikePost({
			postId,
			user,
			setLikesState: (updateFn) =>
				set((state) => ({
					likesState: typeof updateFn === 'function' ? updateFn(state.likesState) : updateFn,
				})),
			setModalOpenId,
		});
	},

	// ===================== SAVE =====================
	savePost: async (postId) => {
		const user = getAuth().currentUser;

		if (!user) {
			showInfoToast('You must be registered to save posts.');
			return;
		}

		const { savedMap } = get();
		if (savedMap[postId]) return;

		try {
			await savePostApi(user.uid, postId);
			set({
				savedMap: {
					...savedMap,
					[postId]: true,
				},
			});
		} catch (e) {
			showErrorToast('Failed to save post');
		}
	},

	// ===================== UI ACTIONS =====================
	search: (queryStr) => {
		const q = queryStr.toLowerCase();
		const filtered = get().posts.filter((p) => p.title?.toLowerCase().includes(q));
		set({ filteredPosts: filtered, visibleCount: 6 });
	},

	sort: (option) => {
		const sorted = [...get().filteredPosts];

		if (option === 'Comment') {
			sorted.sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0));
		} else if (option === 'Like') {
			sorted.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));
		} else if (option === 'New') {
			sorted.sort((a, b) => {
				const timeA = a.createdAt?.toMillis?.() || Date.parse(a.createdAt) || 0;
				const timeB = b.createdAt?.toMillis?.() || Date.parse(b.createdAt) || 0;
				return timeB - timeA;
			});
		}

		set({ filteredPosts: sorted, visibleCount: 6 });
	},

	seeMore: () => {
		set((s) => ({ visibleCount: s.visibleCount + s.postsPerPage }));
	},

	toggleViewMode: (mode) => {
		set({ viewMode: mode });
	},
}));
