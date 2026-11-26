import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { collection, doc, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { auth, db, storage } from './firebase';

export const uploadAvatar = async (fileUri, uid) => {
	if (!fileUri) return '';

	const blob = await new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.onload = function () {
			resolve(xhr.response);
		};
		xhr.onerror = function (e) {
			console.error(e);
			reject(new TypeError('Network request failed for blob conversion'));
		};
		xhr.responseType = 'blob';
		xhr.open('GET', fileUri, true);
		xhr.send();
	});

	const avatarRef = ref(storage, `avatars/${uid}`);

	try {
		await uploadBytes(avatarRef, blob);
		const url = await getDownloadURL(avatarRef);
		return url || '';
	} finally {
		if (blob && typeof blob.close === 'function') {
			blob.close();
		}
	}
};

export const createUserDoc = async (uid, userData) => {
	const userRef = doc(collection(db, 'users'), uid);
	await setDoc(userRef, userData, { merge: true });
};

export const registerUser = async ({ email, password, nickname, avatarFile, country, selectedProfession }) => {
	const userCredential = await createUserWithEmailAndPassword(auth, email, password);
	const user = userCredential.user;

	let avatarURL = '';
	if (avatarFile) {
		avatarURL = await uploadAvatar(avatarFile, user.uid);
	}

	await updateProfile(user, {
		displayName: nickname,
		photoURL: avatarURL,
	});

	const userData = {
		nickname,
		avatar: avatarURL || '',
		country,
		profession: selectedProfession,
		cover: '',
		aboutMe: '',
		createdPosts: [],
		createdComments: [],
		createdReplys: [],
		likedPosts: [],
		likedComments: [],
		facebook: '',
		instagram: '',
		telegram: '',
		savedPosts: [],
	};

	await createUserDoc(user.uid, userData);

	return { user, avatarURL };
};
