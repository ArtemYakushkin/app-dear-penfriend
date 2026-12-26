// import { getAuth } from 'firebase/auth';
// import { useEffect, useState } from 'react';
// import avatarPlaceholder from '../assets/images/avatarFalce.png';
// import {
// 	getUserProfile,
// 	subscribeToAuthorMessages,
// 	subscribeToUserPostCount,
// 	updateAboutMe,
// } from '../service/profileService';
// import { stripHtml } from '../utils/textUtils';

// export const useProfilePage = (user) => {
// 	const [state, setState] = useState({
// 		nickname: user?.displayName || '',
// 		avatar: user?.photoURL || avatarPlaceholder,
// 		country: '',
// 		profession: '',
// 		cover: '',
// 		aboutMe: '',
// 		facebook: '',
// 		instagram: '',
// 		telegram: '',
// 		postCount: 0,
// 		messages: [],
// 		errors: {},
// 	});

// 	const [author, setAuthor] = useState(null);

// 	useEffect(() => {
// 		const unsub = getAuth().onAuthStateChanged(setAuthor);
// 		return unsub;
// 	}, []);

// 	useEffect(() => {
// 		if (!user) return;

// 		getUserProfile(user.uid).then((data) => {
// 			if (!data) return;
// 			setState((s) => ({ ...s, ...data }));
// 		});

// 		const unsubPostCount = subscribeToUserPostCount(user.uid, (count) => {
// 			setState((s) => ({ ...s, postCount: count }));
// 		});

// 		const unsubMessages = subscribeToAuthorMessages(user.uid, (messages) => {
// 			setState((s) => ({ ...s, messages }));
// 		});

// 		return () => {
// 			unsubPostCount();
// 			unsubMessages();
// 		};
// 	}, [user]);

// 	const publishAboutMe = async (text, setIsEditing) => {
// 		const plain = stripHtml(text).trim();
// 		if (plain && !/^[\u0020-\u007E]+$/.test(plain)) {
// 			setState((s) => ({
// 				...s,
// 				errors: { aboutMe: 'English only' },
// 			}));
// 			return;
// 		}

// 		await updateAboutMe(user.uid, text);
// 		setState((s) => ({
// 			...s,
// 			aboutMe: text,
// 			errors: {},
// 		}));
// 		setIsEditing(false);
// 	};

// 	return {
// 		state,
// 		setState,
// 		author,
// 		publishAboutMe,
// 	};
// };

import { useEffect, useState } from 'react';
import { auth } from '../service/firebase';
import {
	getUserProfile,
	subscribeToAuthorMessages,
	subscribeToUserPostCount,
	updateAboutMe,
} from '../service/profileService';
import { stripHtml } from '../utils/textUtils';

const ENGLISH_ONLY_REGEX = /^[\u0020-\u007E\r\n\t]+$/;

export const useProfilePage = (user) => {
	const [state, setState] = useState({
		nickname: user?.displayName || '',
		avatar: user?.photoURL || null, // null вместо import .png
		country: '',
		profession: '',
		cover: '',
		aboutMe: '',
		facebook: '',
		instagram: '',
		telegram: '',
		postCount: 0,
		messages: [],
		errors: {},
	});

	const [author, setAuthor] = useState(null);

	useEffect(() => {
		const unsub = auth.onAuthStateChanged(setAuthor);
		return unsub;
	}, []);

	useEffect(() => {
		if (!user?.uid) return;
		let isMounted = true;

		getUserProfile(user.uid).then((data) => {
			if (!isMounted || !data) return;
			setState((s) => ({ ...s, ...data }));
		});

		const unsubPostCount = subscribeToUserPostCount(user.uid, (count) => {
			if (!isMounted) return;
			setState((s) => ({ ...s, postCount: count }));
		});

		const unsubMessages = subscribeToAuthorMessages(user.uid, (messages) => {
			if (!isMounted) return;
			setState((s) => ({ ...s, messages }));
		});

		return () => {
			isMounted = false;
			unsubPostCount();
			unsubMessages();
		};
	}, [user?.uid]);

	const publishAboutMe = async (text, setIsEditing) => {
		const plain = stripHtml(text).trim();

		if (plain && !ENGLISH_ONLY_REGEX.test(plain)) {
			setState((s) => ({
				...s,
				errors: { ...s.errors, aboutMe: 'English only' },
			}));
			return;
		}

		await updateAboutMe(user.uid, text);
		setState((s) => ({
			...s,
			aboutMe: text,
			errors: { ...s.errors, aboutMe: undefined },
		}));
		setIsEditing(false);
	};

	return {
		state,
		setState,
		author,
		publishAboutMe,
	};
};
