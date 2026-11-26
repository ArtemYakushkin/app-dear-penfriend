import { doc, getDoc } from 'firebase/firestore';
import { showErrorToast } from '../utils/showToasts';
import { db } from './firebase';

export const loadAuthors = async (posts, authors) => {
	const newAuthors = {};
	const uniqueUids = [...new Set(posts.map((p) => p.author?.uid).filter(Boolean))];

	for (const uid of uniqueUids) {
		if (!authors[uid]) {
			try {
				const authorSnap = await getDoc(doc(db, 'users', uid));
				if (authorSnap.exists()) {
					newAuthors[uid] = authorSnap.data();
				}
			} catch (err) {
				showErrorToast(`Author loading error: ${err}`);
			}
		}
	}

	return newAuthors;
};
