import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';
import Typo from './Typo';

const VIDEO_SOURCE = require('../assets/images/Video/Promo_Dear_Penfriend.mp4');
const PREVIEW_IMAGE = require('../assets/images/Video/Cover_video.png');

const AboutProjectVideo = () => {
	const { colors } = useTheme();
	const [isPlaying, setIsPlaying] = useState(false);

	const player = useVideoPlayer(VIDEO_SOURCE, (p) => {
		p.loop = false;
	});

	const handlePlay = () => {
		setIsPlaying(true);
		player.play();
	};

	return (
		<View style={{ backgroundColor: colors.bgMode, paddingVertical: 60, paddingHorizontal: 14 }}>
			<Typo size={40} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 24 }}>
				About the project
			</Typo>

			<View
				style={{
					width: '100%',
					aspectRatio: 16 / 9,
					borderRadius: 20,
					overflow: 'hidden',
					backgroundColor: colors.bgModal,
				}}
			>
				{isPlaying ? (
					<VideoView
						player={player}
						style={{ width: '100%', height: '100%', borderRadius: 20 }}
						nativeControls
						allowsPictureInPicture
						contentFit="cover"
					/>
				) : (
					<Pressable onPress={handlePlay} style={{ width: '100%', height: '100%', position: 'relative' }}>
						<Image
							source={PREVIEW_IMAGE}
							style={{ width: '100%', height: '100%', borderRadius: 20 }}
							resizeMode="cover"
						/>
						<View
							style={{
								...StyleSheet.absoluteFill,
								backgroundColor: 'rgba(0, 0, 0, 0.25)',
								alignItems: 'center',
								justifyContent: 'center',
							}}
						>
							<View
								style={{
									width: 68,
									height: 68,
									borderRadius: 100,
									alignItems: 'center',
									justifyContent: 'center',
									backgroundColor: colors.accent,
									opacity: 0.8,
								}}
							>
								<MyIcon name="play" size={66} color={colors.white} />
							</View>
						</View>
					</Pressable>
				)}
			</View>
		</View>
	);
};

export default AboutProjectVideo;
