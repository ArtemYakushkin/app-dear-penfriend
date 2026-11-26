import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { showErrorToast, showSuccessToast } from '../utils/showToasts';
import { db } from './firebase';

export const handlePollVote = async ({
	index,
	user,
	selectedAnswer,
	pollVotes,
	postId,
	pollKey,
	setSelectedAnswer,
	setPollVotes,
	setIsModalOpen,
}) => {
	if (!user) {
		setIsModalOpen(true);
		return;
	}

	if (selectedAnswer !== null && selectedAnswer !== undefined) return;

	try {
		const updatedVotes = Array.isArray(pollVotes) ? [...pollVotes] : [];
		updatedVotes[index] = (updatedVotes[index] || 0) + 1;

		const postRef = doc(db, 'posts', String(postId));
		await updateDoc(postRef, {
			pollVotes: updatedVotes,
			lastVoteTime: serverTimestamp(),
		});

		setSelectedAnswer(index);
		setPollVotes(updatedVotes);

		await AsyncStorage.setItem(pollKey, JSON.stringify({ selectedAnswer: index }));

		showSuccessToast('Your vote has been recorded!');
	} catch (error) {
		showErrorToast('Failed to record your vote.');
	}
};
