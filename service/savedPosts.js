import { arrayRemove, arrayUnion, doc, getDoc, updateDoc } from 'firebase/firestore';
import { showErrorToast, showSuccessToast } from '../utils/showToasts';
import { db } from './firebase';

export const fetchSavedPosts = async (userId) => {
	const snap = await getDoc(doc(db, 'users', userId));
	if (!snap.exists()) return [];
	const data = snap.data();
	return data.savedPosts || [];
};

export const savePostApi = async (userId, postId) => {
	await updateDoc(doc(db, 'users', userId), {
		savedPosts: arrayUnion(postId),
	});
};

export const displaySavedPosts = async (uid) => {
	const userDocRef = doc(db, 'users', uid);
	const userSnapshot = await getDoc(userDocRef);

	if (!userSnapshot.exists()) return [];

	const userData = userSnapshot.data();
	const postIds = (userData.savedPosts || []).filter(Boolean);

	if (postIds.length === 0) return [];

	const postPromises = postIds.map(async (postId) => {
		const postRef = doc(db, 'posts', postId);
		const postSnap = await getDoc(postRef);

		if (!postSnap.exists()) return null;

		const postData = postSnap.data();

		// Проверяем, есть ли author и его uid перед запросом
		if (!postData.author?.uid) {
			return { id: postSnap.id, ...postData, author: null };
		}

		const authorRef = doc(db, 'users', postData.author.uid);
		const authorSnap = await getDoc(authorRef);
		const authorData = authorSnap.exists() ? authorSnap.data() : null;

		return { id: postSnap.id, ...postData, author: authorData };
	});

	const results = await Promise.all(postPromises);
	return results.filter((post) => post !== null);
};

export const filterAndSortPosts = (posts, searchQuery, sortOrder) => {
	let filtered = [...posts];

	if (searchQuery.trim()) {
		const query = searchQuery.toLowerCase();
		filtered = filtered.filter(
			(post) => post.title?.toLowerCase().includes(query) || post.text?.toLowerCase().includes(query),
		);
	}

	filtered.sort((a, b) => {
		const dateA = new Date(a.createdAt).getTime();
		const dateB = new Date(b.createdAt).getTime();
		return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
	});

	return filtered;
};

export const removeSavedPost = async (uid, postId, setPosts) => {
	try {
		const userRef = doc(db, 'users', uid);
		await updateDoc(userRef, {
			savedPosts: arrayRemove(postId),
		});

		setPosts((prev) => prev.filter((post) => post.id !== postId));
		showSuccessToast('Post removed from saved items.');
	} catch (error) {
		showErrorToast('Failed to remove the post.');
	}
};
