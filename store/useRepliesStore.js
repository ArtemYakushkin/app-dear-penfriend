// import { collection, doc, getDoc, onSnapshot, orderBy, query, where } from 'firebase/firestore';
// import { create } from 'zustand';
// import { db } from '../service/firebase';

// export const useRepliesStore = create((set) => ({
// 	replies: [],
// 	loading: true,

// 	subscribeToReplies: (commentId) => {
// 		const q = query(collection(db, 'replys'), where('commentId', '==', commentId), orderBy('createdAt', 'desc'));

// 		return onSnapshot(q, async (snap) => {
// 			const items = [];

// 			for (const docSnap of snap.docs) {
// 				const data = docSnap.data();

// 				const authorSnap = await getDoc(doc(db, 'users', data.author.uid));

// 				items.push({
// 					id: docSnap.id,
// 					...data,
// 					author: authorSnap.exists()
// 						? {
// 								...authorSnap.data(),
// 								id: data.author.uid,
// 							}
// 						: { nickname: 'Unknown', avatar: null },
// 				});
// 			}

// 			set({ replies: items, loading: false });
// 		});
// 	},
// }));

import { collection, doc, getDoc, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { create } from 'zustand';
import { db } from '../service/firebase';

export const useRepliesStore = create((set) => ({
	repliesByCommentId: {},
	loadingByCommentId: {},

	subscribeToReplies: (commentId) => {
		if (!commentId) return () => {};

		set((state) => ({
			loadingByCommentId: {
				...state.loadingByCommentId,
				[commentId]: true,
			},
		}));

		const q = query(collection(db, 'replys'), where('commentId', '==', commentId), orderBy('createdAt', 'desc'));

		return onSnapshot(q, async (snap) => {
			const items = await Promise.all(
				snap.docs.map(async (docSnap) => {
					const data = docSnap.data();
					const authorUid = data.author?.uid;

					let authorData = { nickname: 'Unknown', avatar: null };

					if (authorUid) {
						const authorSnap = await getDoc(doc(db, 'users', authorUid));
						if (authorSnap.exists()) {
							const userData = authorSnap.data();
							authorData = {
								id: authorUid,
								nickname: userData.nickname ?? 'Unknown',
								avatar: userData.avatar ?? null,
								...userData,
							};
						}
					}

					return {
						id: docSnap.id,
						...data,
						author: authorData,
					};
				}),
			);

			set((state) => ({
				repliesByCommentId: {
					...state.repliesByCommentId,
					[commentId]: items,
				},
				loadingByCommentId: {
					...state.loadingByCommentId,
					[commentId]: false,
				},
			}));
		});
	},
}));
