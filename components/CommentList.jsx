import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useCommentsStore } from '../store/useCommentsStore';
import CommentItem from './CommentItem';
import InfoBoard from './InfoBoard';
import Loader from './Loader';

const CommentList = ({ postId }) => {
	const { comments, loading, subscribeToComments } = useCommentsStore();

	useEffect(() => {
		const unsub = subscribeToComments(postId);
		return () => unsub();
	}, [postId, subscribeToComments]);

	if (loading) return <Loader />;

	if (!comments.length) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<InfoBoard message={'There are no comments yet'} />
			</View>
		);
	}

	return (
		<View style={{ gap: 20, paddingBottom: 30 }}>
			{comments.map((comment) => (
				<CommentItem key={comment.id} comment={comment} postId={postId} />
			))}
		</View>
	);
};

export default CommentList;
