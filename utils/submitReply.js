import { notifyCommentAuthorAboutReply } from '../service/notificationsService';
import { createReply } from '../service/repliesService';
import { isEnglishOnly } from './englishValidators';
import { showSuccessToast } from './showToasts';

export const submitReply = async ({ text, user, postId, commentId, setError, onSuccess }) => {
	setError('');

	if (!text.trim()) {
		setError('Reply cannot be empty.');
		return;
	}

	if (!isEnglishOnly(text)) {
		setError('Reply must contain only English letters and emojis.');
		return;
	}

	try {
		const replyId = await createReply({
			postId,
			commentId,
			text,
			user,
		});

		await notifyCommentAuthorAboutReply({
			postId,
			commentId,
			replyId,
			sender: {
				id: user.uid,
				nickname: user.displayName,
				photoURL: user.photoURL,
			},
		});

		showSuccessToast('Reply added successfully!');
		onSuccess?.();
	} catch (e) {
		setError('Error sending reply');
	}
};
