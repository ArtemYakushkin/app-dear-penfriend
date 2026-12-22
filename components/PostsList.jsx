import React from 'react';
import { Platform, View } from 'react-native';
import { colors } from '../constants/theme';
import Button from './Button';
import InfoBoard from './InfoBoard';
import Loader from './Loader';
import Post from './Post';
import Typo from './Typo';

const PostsList = ({ posts, isLoading, onSeeMore, showSeeMore }) => {
	return (
		<View style={{ marginBottom: 40 }}>
			{isLoading ? (
				<Loader />
			) : posts.length > 0 ? (
				<View style={{ gap: 20 }}>
					{posts.map((post) => (
						<Post key={post.id} post={post} />
					))}
				</View>
			) : (
				<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
					<InfoBoard message="No posts found" />
				</View>
			)}

			{!isLoading && posts.length > 0 && showSeeMore && (
				<View style={{ marginTop: 40, alignItems: 'center' }}>
					<Button
						onPress={onSeeMore}
						style={{ width: Platform.OS === 'ios' ? 160 : 130, paddingVertical: 10, paddingHorizontal: 26 }}
					>
						<Typo size={20} weight="SemiBold" color={colors.white}>
							See more
						</Typo>
					</Button>
				</View>
			)}
		</View>
	);
};

export default PostsList;
