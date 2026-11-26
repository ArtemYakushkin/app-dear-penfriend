import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const MediaCarousel = ({ media }) => {
	const [activeIndex, setActiveIndex] = useState(0);

	if (!Array.isArray(media) || media.length <= 1) return null;

	return (
		<View style={{ width: SCREEN_WIDTH, height: '100%' }}>
			<FlatList
				data={media}
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				onScroll={(e) => {
					const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
					setActiveIndex(index);
				}}
				scrollEventThrottle={16}
				keyExtractor={(_, i) => i.toString()}
				renderItem={({ item }) => <CarouselItem url={item} />}
			/>

			{/* Точки внизу */}
			<View
				style={{
					position: 'absolute',
					bottom: 8,
					flexDirection: 'row',
					alignSelf: 'center',
					gap: 6,
					backgroundColor: '#2f7bf633',
					paddingVertical: 2,
					paddingHorizontal: 6,
					borderRadius: 6,
				}}
			>
				{media.map((_, i) => (
					<View
						key={i}
						style={[
							{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff' },
							activeIndex === i && { backgroundColor: '#2f7bf6', width: 12 },
						]}
					/>
				))}
			</View>
		</View>
	);
};

const CarouselItem = ({ url }) => {
	const isVideo = typeof url === 'string' && url.includes('.mp4');
	const player = useVideoPlayer(isVideo ? url : null, (p) => {
		p.loop = true;
		p.muted = true;
		p.play();
	});

	if (isVideo) {
		return (
			<View style={{ width: SCREEN_WIDTH, height: '100%' }}>
				<VideoView player={player} style={{ width: SCREEN_WIDTH, height: '100%' }} nativeControls={false} />
			</View>
		);
	}

	return <Image source={{ uri: url }} style={{ width: SCREEN_WIDTH, height: '100%' }} resizeMode="contain" />;
};

export default MediaCarousel;
