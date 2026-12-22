import React, { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Slide1 from './slides/Slide1';
import Slide2 from './slides/Slide2';
import Slide3 from './slides/Slide3';
import Slide4 from './slides/Slide4';

const SLIDES = [
	{ id: 'slide1', Component: Slide1 },
	{ id: 'slide2', Component: Slide2 },
	{ id: 'slide3', Component: Slide3 },
	{ id: 'slide4', Component: Slide4 },
];

const AboutSlider = () => {
	const { width } = useWindowDimensions();
	const { colors } = useTheme();
	const [activeIndex, setActiveIndex] = useState(0);

	const handleScroll = (event) => {
		const offsetX = event.nativeEvent.contentOffset.x;
		const index = Math.round(offsetX / width);
		if (index >= 0 && index < SLIDES.length && index !== activeIndex) {
			setActiveIndex(index);
		}
	};

	return (
		<View style={{ position: 'relative', backgroundColor: colors.bgMode, paddingVertical: 60 }}>
			<ScrollView
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				onScroll={handleScroll}
				scrollEventThrottle={16}
			>
				{SLIDES.map(({ id, Component }) => (
					<View
						key={id}
						style={{
							width,
							minHeight: 160,
						}}
					>
						<Component />
					</View>
				))}
			</ScrollView>

			<View
				style={{
					position: 'absolute',
					top: 25,
					alignSelf: 'center',
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 6,
					backgroundColor: '#2f7bf633',
					paddingVertical: 2,
					paddingHorizontal: 6,
					borderRadius: 6,
				}}
			>
				{SLIDES.map((slide, index) => {
					const isActive = index === activeIndex;
					return (
						<View
							key={slide.id}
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
		</View>
	);
};

const styles = StyleSheet.create({
	dotsRow: {
		alignSelf: 'center',
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
		backgroundColor: '#2f7bf633',
		paddingVertical: 4,
		paddingHorizontal: 8,
		borderRadius: 8,
		marginTop: 14,
	},
	dot: {
		height: 6,
		borderRadius: 999,
	},
});

export default AboutSlider;
