import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useRepliesStore } from '../store/useRepliesStore';
import InfoBoard from './InfoBoard';
import Loader from './Loader';
import ReplyItem from './ReplyItem';

const EMPTY_REPLIES = [];

const ReplyList = ({ commentId }) => {
	const replies = useRepliesStore((s) => s.repliesByCommentId[commentId] ?? EMPTY_REPLIES);
	const loading = useRepliesStore((s) => s.loadingByCommentId[commentId] ?? true);
	const subscribeToReplies = useRepliesStore((s) => s.subscribeToReplies);

	useEffect(() => {
		const unsub = subscribeToReplies(commentId);
		return () => unsub();
	}, [commentId, subscribeToReplies]);

	if (loading) return <Loader />;

	if (!replies.length) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<InfoBoard message={'No replies yet'} />
			</View>
		);
	}

	return (
		<View style={{ gap: 20 }}>
			{replies.map((reply) => (
				<ReplyItem key={reply.id} reply={reply} />
			))}
		</View>
	);
};

export default ReplyList;
