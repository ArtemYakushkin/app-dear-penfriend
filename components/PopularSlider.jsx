import React, { useRef, useState } from 'react';
import { Animated, Image, Pressable, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';
import Typo from './Typo';

const CARD_GAP = 6;
const SIDE_PEEK = 32;

const PopularSlider = ({ posts = [], authors = {}, onPostClick }) => {
	const { width: screenWidth } = useWindowDimensions();
	const { colors, isDark } = useTheme();
	const scrollX = useRef(new Animated.Value(0)).current;
	const [activeIndex, setActiveIndex] = useState(0);

	if (!posts.length) return null;

	const cardWidth = Math.max(240, screenWidth - SIDE_PEEK * 2);
	const snapInterval = cardWidth + CARD_GAP;
	const horizontalInset = (screenWidth - cardWidth) / 2;

	const renderItem = ({ item, index }) => {
		const inputRange = [(index - 1) * snapInterval, index * snapInterval, (index + 1) * snapInterval];

		const scale = scrollX.interpolate({
			inputRange,
			outputRange: [0.94, 1, 0.94],
			extrapolate: 'clamp',
		});

		const opacity = scrollX.interpolate({
			inputRange,
			outputRange: [0.72, 1, 0.72],
			extrapolate: 'clamp',
		});

		const author = item?.author?.uid ? authors?.[item.author.uid] : null;
		const coverUri = Array.isArray(item.media) ? item.media[0] : item.media;
		const isVideo = typeof coverUri === 'string' && coverUri.includes('.mp4');

		return (
			<Animated.View
				style={{
					width: cardWidth,
					marginRight: index === posts.length - 1 ? 0 : CARD_GAP,
					transform: [{ scale }],
					opacity,
				}}
			>
				<Pressable
					onPress={() => onPostClick?.(item.id)}
					style={({ pressed }) => [
						{ borderRadius: 30, borderWidth: 1, overflow: 'hidden' },
						{
							backgroundColor: colors.bgPost,
							borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)',
							transform: [{ scale: pressed ? 0.985 : 1 }],
						},
					]}
				>
					{/* Обложка */}
					<View
						style={{ backgroundColor: colors.bgToolbar, width: '100%', height: 250, position: 'relative' }}
					>
						{coverUri && !isVideo ? (
							<Image
								source={{ uri: coverUri }}
								style={{ width: '100%', height: '100%' }}
								resizeMode="cover"
							/>
						) : (
							<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
								<MyIcon name={isVideo ? 'video' : 'sparkles'} size={32} color={colors.grey} />
							</View>
						)}
					</View>

					{/* Контент карточки */}
					<View style={{ paddingHorizontal: 14, paddingVertical: 20, gap: 14 }}>
						<Typo size={22} weight="Bold" color={colors.blackChange} numberOfLines={2}>
							{item.title || 'Untitled post'}
						</Typo>

						{/* Автор и метрики */}
						<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
							<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
								{author?.avatar ? (
									<Image
										source={{ uri: author.avatar }}
										style={{ width: 30, height: 30, borderRadius: 15 }}
									/>
								) : (
									<View
										style={{
											backgroundColor: colors.accent,
											width: 30,
											height: 30,
											borderRadius: 15,
											alignItems: 'center',
											justifyContent: 'center',
										}}
									>
										<Typo size={16} weight="Bold" color={colors.white}>
											{author?.nickname ? author.nickname.charAt(0).toUpperCase() : 'U'}
										</Typo>
									</View>
								)}
								<Typo size={16} color={colors.blackChange} numberOfLines={1} style={{ maxWidth: 110 }}>
									{author?.nickname || 'Author'}
								</Typo>
							</View>

							<View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
								<View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
									<MyIcon name="heart" size={24} color={colors.blackChange} />
									<Typo size={16} color={colors.blackChange}>
										{item.likesCount ?? item.likes?.length ?? 0}
									</Typo>
								</View>
								<View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
									<MyIcon name="chat" size={24} color={colors.blackChange} />
									<Typo size={16} color={colors.blackChange}>
										{item.comments?.length ?? 0}
									</Typo>
								</View>
							</View>
						</View>
					</View>
				</Pressable>
			</Animated.View>
		);
	};

	return (
		<View style={{ marginHorizontal: -10 }}>
			<Animated.FlatList
				data={posts}
				keyExtractor={(item, idx) => String(item?.id ?? idx)}
				renderItem={renderItem}
				horizontal
				showsHorizontalScrollIndicator={false}
				snapToInterval={snapInterval}
				snapToAlignment="start"
				decelerationRate="fast"
				contentContainerStyle={{
					paddingHorizontal: horizontalInset,
				}}
				onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
					useNativeDriver: true,
					listener: (event) => {
						const offsetX = event.nativeEvent.contentOffset.x;
						const nextIndex = Math.round(offsetX / snapInterval);
						if (nextIndex >= 0 && nextIndex < posts.length && nextIndex !== activeIndex) {
							setActiveIndex(nextIndex);
						}
					},
				})}
				scrollEventThrottle={16}
			/>

			{/* Индикаторы страниц */}
			{posts.length > 1 && (
				<View
					style={{
						alignSelf: 'center',
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 6,
						backgroundColor: '#2f7bf633',
						paddingVertical: 2,
						paddingHorizontal: 6,
						borderRadius: 6,
						marginTop: 16,
					}}
				>
					{posts.map((item, idx) => {
						const isActive = idx === activeIndex;
						return (
							<View
								key={String(item?.id ?? idx)}
								style={[
									{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff' },
									{
										backgroundColor: isActive ? colors.accent : colors.white,
										width: isActive ? 12 : 6,
									},
								]}
							/>
						);
					})}
				</View>
			)}
		</View>
	);
};

export default PopularSlider;
