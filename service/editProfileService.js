import * as FileSystem from 'expo-file-system/legacy';
import { updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db, storage } from './firebase';

const uploadAsset = async (storagePath, asset) => {
	const uri = typeof asset === 'string' ? asset : asset?.uri;
	if (!uri) return null;

	if (uri.startsWith('http://') || uri.startsWith('https://')) {
		return uri;
	}

	const currentUser = auth.currentUser;
	if (!currentUser) {
		throw new Error('User is not authenticated');
	}

	const idToken = await currentUser.getIdToken();
	const bucket = storage.app.options.storageBucket;
	if (!bucket) {
		throw new Error('Missing storageBucket in Firebase config');
	}

	const encodedPath = encodeURIComponent(storagePath);
	const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o?uploadType=media&name=${encodedPath}`;
	const contentType = asset?.mimeType || 'image/jpeg';

	const res = await FileSystem.uploadAsync(uploadUrl, uri, {
		httpMethod: 'POST',
		uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
		headers: {
			Authorization: `Bearer ${idToken}`,
			'Content-Type': contentType,
		},
	});

	if (res.status < 200 || res.status >= 300) {
		throw new Error(`Storage upload failed (${res.status}): ${res.body}`);
	}

	const parsed = JSON.parse(res.body || '{}');
	const token = parsed.downloadTokens;
	const url = token
		? `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodedPath}?alt=media&token=${token}`
		: `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodedPath}?alt=media`;
	return url;
};

export const updateUserProfile = async ({ user, form, newAvatar, newCover }) => {
	const uid = user?.uid || auth.currentUser?.uid;
	if (!uid) throw new Error('User is not authenticated');

	let avatarURL = form.avatar || '';
	let coverURL = form.cover || '';

	if (newAvatar) {
		const uploadedAvatar = await uploadAsset(`avatars/${uid}`, newAvatar);
		if (uploadedAvatar) avatarURL = uploadedAvatar;
	}

	if (newCover) {
		const uploadedCover = await uploadAsset(`covers/${uid}`, newCover);
		if (uploadedCover) coverURL = uploadedCover;
	}

	const authUser = auth.currentUser || user;
	if (authUser && typeof authUser.reload === 'function') {
		await updateProfile(authUser, {
			displayName: form.nickname,
			photoURL: avatarURL || null,
		});
	}

	const payload = {
		nickname: form.nickname,
		country: form.country,
		profession: form.profession,
		avatar: avatarURL,
		cover: coverURL,
		telegram: form.telegram || '',
		instagram: form.instagram || '',
		facebook: form.facebook || '',
	};

	await updateDoc(doc(db, 'users', uid), payload);

	return payload;
};
