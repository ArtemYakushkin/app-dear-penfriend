import { createComment } from '../service/commentsService';
import { notifyPostAuthorAboutComment } from '../service/notificationsService';
import { isEnglishOnly } from './englishValidators';
import { showSuccessToast } from './showToasts';

export const submitComment = async ({ text, user, postId, onSuccess, setError }) => {
	setError('');

	if (!text.trim()) {
		setError('Comment cannot be empty.');
		return;
	}

	if (!isEnglishOnly(text)) {
		setError('Comment must contain only English letters and emojis.');
		return;
	}

	try {
		const commentId = await createComment({ postId, text, user });

		await notifyPostAuthorAboutComment({
			postId,
			commentId,
			sender: {
				id: user.uid,
				nickname: user.displayName,
				photoURL: user.photoURL,
			},
		});

		showSuccessToast('Comment added successfully!');
		onSuccess?.();
	} catch (e) {
		setError('Error sending comment');
	}
};
