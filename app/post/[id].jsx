import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import { Dimensions, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native';
import Markdown from 'react-native-markdown-display';
import AuthRequiredModal from '../../components/AuthRequiredModal';
import ButtonBack from '../../components/ButtonBack';
import ButtonEditPost from '../../components/ButtonEditPost';
import CommentsModal from '../../components/CommentsModal';
import Header from '../../components/Header';
import { MyIcon } from '../../components/Icons';
import MediaCarousel from '../../components/MediaCarousel';
import Poll from '../../components/Poll';
import PopularPosts from '../../components/PopularPosts';
import Quiz from '../../components/Quiz';
import ScreenWrapper from '../../components/ScreenWrapper';
import Typo from '../../components/Typo';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';
import { usePostsStore } from '../../store/usePostsStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MEDIA_HEIGHT = SCREEN_WIDTH * (1080 / 1920);

const PostDetails = () => {
	const { user } = useAuthStore();
	const { colors } = useTheme();
	const { id } = useLocalSearchParams();
	const router = useRouter();

	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isCommentsModalVisible, setIsCommentsModalVisible] = useState(false);

	const post = usePostsStore((s) => s.posts?.find((item) => item.id === id));
	const author = usePostsStore((s) => (post?.author?.uid ? s.authors?.[post.author.uid] : null));
	const mediaList = Array.isArray(post.media) ? post.media : [];
	const isSingle = mediaList.length === 1;
	const singleMedia = isSingle ? mediaList[0] : null;
	const isSingleVideo = typeof singleMedia === 'string' && singleMedia.includes('.mp4');
	const player = useVideoPlayer(isSingleVideo ? singleMedia : null, (p) => {
		p.loop = true;
		p.muted = false;
		p.play();
	});
	const handleLike = usePostsStore((s) => s.handleLike);
	const { liked, likesCount } = usePostsStore((s) => s.likesState[post.id]) || {
		liked: false,
		likesCount: post.likes?.length || 0,
	};
	const savePost = usePostsStore((s) => s.savePost);
	const isSaved = usePostsStore((s) => s.savedMap[post.id]);
	const isAuthor = Boolean(user?.uid && post?.author?.uid && user.uid === post.author.uid);

	const handleEditPost = () => {
		if (!id) return;
		router.push({
			pathname: '/edit-post/[postId]',
			params: { postId: id },
		});
	};

	return (
		<ScreenWrapper paddingHorizontal={0}>
			<View style={{ paddingHorizontal: 10 }}>
				<Header
					leftIcon={<ButtonBack />}
					rightIcon={isAuthor ? <ButtonEditPost onPress={handleEditPost} /> : null}
				/>
			</View>

			<ScrollView showsVerticalScrollIndicator={false}>
				<View style={{ paddingHorizontal: 10 }}>
					{/* Author */}
					<TouchableOpacity
						onPress={() => router.push(`/author/${post.author.uid}`)}
						activeOpacity={0.8}
						style={{
							marginBottom: 20,
							marginTop: 20,
							flexDirection: 'row',
							alignItems: 'center',
							gap: 20,
						}}
					>
						{author?.avatar ? (
							<Image
								source={{ uri: author?.avatar }}
								style={{
									width: 48,
									height: 48,
									borderRadius: 50,
								}}
							/>
						) : (
							<View
								style={{
									width: 48,
									height: 48,
									borderRadius: 50,
									alignItems: 'center',
									justifyContent: 'center',
									backgroundColor: colors.accent,
								}}
							>
								<Typo size={32} weight="Bold" color={colors.white}>
									{author?.nickname ? author?.nickname.charAt(0).toUpperCase() : 'U'}
								</Typo>
							</View>
						)}
						<View>
							<Typo size={18} color={colors.blackChange}>
								{author?.nickname || 'Unknown Author'}
							</Typo>
							<Typo size={12} color={colors.grey}>
								{new Date(post.createdAt).toLocaleDateString()}
							</Typo>
						</View>
					</TouchableOpacity>

					{/* Title */}
					<Typo size={26} weight="Bold" color={colors.blackChange} style={{ marginBottom: 20 }}>
						{post.title}
					</Typo>

					{/* Media */}
					<View
						style={{
							width: '100%',
							height: MEDIA_HEIGHT,
							overflow: 'hidden',
							marginBottom: 20,
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						{mediaList.length > 1 ? (
							<MediaCarousel media={mediaList} />
						) : isSingleVideo ? (
							<VideoView
								player={player}
								style={{ width: SCREEN_WIDTH, height: '100%' }}
								nativeControls={true}
							/>
						) : singleMedia ? (
							<Image
								source={{ uri: singleMedia }}
								style={{ width: SCREEN_WIDTH, height: '100%' }}
								resizeMode="contain"
							/>
						) : null}
					</View>

					{/* Description */}
					<Markdown
						style={{
							body: {
								color: colors.blackChange,
								fontSize: 20,
								lineHeight: 20,
							},
							paragraph: {
								marginTop: 0,
								marginBottom: 20,
							},
						}}
					>
						{post.text}
					</Markdown>

					{/* Poll or quiz */}
					{post.quiz && post.quiz.question && post.quiz.answers && (
						<Quiz quizData={post.quiz} user={user} postId={post.id} />
					)}
					{post.poll && <Poll pollData={post.poll} postId={post.id} user={user} />}

					{/* Line */}
					<View style={{ width: '100%', height: 1, backgroundColor: colors.grey, marginBottom: 20 }} />

					{/* Footer */}
					<View
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'space-between',
							marginBottom: 30,
						}}
					>
						<View style={{ flexDirection: 'row', gap: 5 }}>
							<Pressable
								onPress={() => handleLike(post.id, () => setIsModalVisible(true))}
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									gap: 6,
									paddingVertical: 6,
									paddingHorizontal: 8,
									borderRadius: 5,
									backgroundColor: colors.bgInput,
								}}
							>
								{liked ? (
									<MyIcon name="heart-full" size={24} color={colors.red} />
								) : (
									<MyIcon name="heart" size={24} color={colors.blackChange} />
								)}
								<Typo size={16} color={colors.blackChange}>
									{likesCount}
								</Typo>
							</Pressable>

							<View
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									gap: 6,
									paddingVertical: 6,
									paddingHorizontal: 8,
									borderRadius: 5,
									backgroundColor: colors.bgInput,
								}}
							>
								<MyIcon name="eye-outline" size={24} color={colors.blackChange} />
								<Typo size={16} color={colors.blackChange}>
									{post.views || 0}
								</Typo>
							</View>

							<Pressable
								onPress={() => setIsCommentsModalVisible(true)}
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									gap: 6,
									paddingVertical: 6,
									paddingHorizontal: 8,
									borderRadius: 5,
									backgroundColor: colors.bgInput,
								}}
							>
								<MyIcon name="chat" size={24} color={colors.blackChange} />
								<Typo size={16} color={colors.blackChange}>
									{post.comments?.length || 0}
								</Typo>
							</Pressable>
						</View>

						<Pressable onPress={() => savePost(post.id)}>
							{isSaved ? (
								<MyIcon name="bookmark-full" size={24} color={colors.blackChange} />
							) : (
								<MyIcon name="bookmark" size={24} color={colors.blackChange} />
							)}
						</Pressable>
					</View>
				</View>

				{/* Popular posts */}
				<PopularPosts />
			</ScrollView>

			<AuthRequiredModal visible={isModalVisible} onClose={() => setIsModalVisible(false)} />

			<CommentsModal
				visible={isCommentsModalVisible}
				onClose={() => setIsCommentsModalVisible(false)}
				postId={post.id}
				comments={post.comments || []}
			/>
		</ScreenWrapper>
	);
};

export default PostDetails;
