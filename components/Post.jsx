import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import { Dimensions, Image, Pressable, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { usePostsStore } from '../store/usePostsStore';
import AuthRequiredModal from './AuthRequiredModal';
import { MyIcon } from './Icons';
import MediaCarousel from './MediaCarousel';
import Typo from './Typo';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Считаем пропорциональную высоту для 1920x1080 (9:16) под ширину экрана
const MEDIA_HEIGHT = SCREEN_WIDTH * (1080 / 1920);

const Post = ({ post }) => {
	const { colors } = useTheme();
	const router = useRouter();
	const { liked, likesCount } = usePostsStore((s) => s.likesState[post.id]) || {
		liked: false,
		likesCount: post.likes?.length || 0,
	};

	const [isModalVisible, setIsModalVisible] = useState(false);

	const isSaved = usePostsStore((s) => s.savedMap[post.id]);
	const handleLike = usePostsStore((s) => s.handleLike);
	const savePost = usePostsStore((s) => s.savePost);
	const author = usePostsStore((s) => s.authors[post.author?.uid]);
	const mediaList = Array.isArray(post.media) ? post.media : [];
	const isSingle = mediaList.length === 1;
	const singleMedia = isSingle ? mediaList[0] : null;
	const isSingleVideo = typeof singleMedia === 'string' && singleMedia.includes('.mp4');

	const player = useVideoPlayer(isSingleVideo ? singleMedia : null, (p) => {
		p.loop = true;
		p.muted = true;
		p.play();
	});

	return (
		<View
			style={{
				width: '100%',
				paddingVertical: 20,
				borderRadius: 30,
				backgroundColor: colors.bgPost,
			}}
		>
			{/* Header */}
			<TouchableOpacity
				onPress={() => router.push(`/author/${post.author.uid}`)}
				activeOpacity={0.8}
				style={{ paddingHorizontal: 20, marginBottom: 20, flexDirection: 'row', alignItems: 'center' }}
			>
				{author?.avatar ? (
					<Image
						source={{ uri: author?.avatar }}
						style={{
							width: 40,
							height: 40,
							borderRadius: 50,
							marginRight: 6,
						}}
					/>
				) : (
					<View
						style={{
							width: 40,
							height: 40,
							borderRadius: 50,
							alignItems: 'center',
							justifyContent: 'center',
							backgroundColor: colors.accent,
							marginRight: 6,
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

			{/* Content */}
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
					<VideoView player={player} style={{ width: SCREEN_WIDTH, height: '100%' }} nativeControls={false} />
				) : singleMedia ? (
					<Image
						source={{ uri: singleMedia }}
						style={{ width: SCREEN_WIDTH, height: '100%' }}
						resizeMode="contain"
					/>
				) : null}
			</View>

			{/* Text */}
			<TouchableOpacity
				onPress={() => router.push(`/post/${post.id}`)}
				activeOpacity={0.8}
				style={{ paddingHorizontal: 20 }}
			>
				<Typo size={22} weight="Bold" color={colors.blackChange} style={{ marginBottom: 10 }}>
					{post.title}
				</Typo>
				<Typo size={16} color={colors.blackChange} numberOfLines={3} style={{ marginBottom: 10 }}>
					{post.text}
				</Typo>
				<View style={{ alignItems: 'flex-end', marginBottom: 20 }}>
					<Typo size={18} color={colors.accent}>
						More
					</Typo>
					<View style={{ width: 33, height: 1, backgroundColor: colors.accent }} />
				</View>
			</TouchableOpacity>

			{/* Footer */}
			<View
				style={{
					paddingHorizontal: 20,
					marginTop: 'auto',
				}}
			>
				<View style={{ width: '100%', height: 1, backgroundColor: colors.grey }} />

				<View
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
						paddingTop: 22,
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
							<MyIcon name="chat" size={24} color={colors.blackChange} />
							<Typo size={16} color={colors.blackChange}>
								{post.comments?.length || 0}
							</Typo>
						</View>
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

			<AuthRequiredModal visible={isModalVisible} onClose={() => setIsModalVisible(false)} />
		</View>
	);
};

export default Post;
