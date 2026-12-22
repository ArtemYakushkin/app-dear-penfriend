import { useRouter } from 'expo-router';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../service/firebase';
import { showErrorToast } from '../utils/showToasts';

export const useFirstPost = () => {
	const [firstPostId, setFirstPostId] = useState(null);
	const router = useRouter();

	useEffect(() => {
		let isMounted = true;

		const fetchFirstPost = async () => {
			try {
				const postsRef = collection(db, 'posts');
				const q = query(postsRef, orderBy('createdAt', 'asc'), limit(1));
				const querySnapshot = await getDocs(q);

				if (isMounted && !querySnapshot.empty) {
					setFirstPostId(querySnapshot.docs[0].id);
				}
			} catch (error) {
				showErrorToast('Error retrieving first post:', error);
			}
		};

		fetchFirstPost();

		return () => {
			isMounted = false;
		};
	}, []);

	const handleFirstPostClick = () => {
		if (firstPostId) {
			router.push(`/post/${firstPostId}`);
		}
	};

	return { handleFirstPostClick, firstPostId };
};
