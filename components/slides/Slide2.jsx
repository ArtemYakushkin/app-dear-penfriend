import React from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';
import SlideAvatar from './SlideAvatar';

const Slide2 = () => {
	const { colors } = useTheme();
	const { width } = useWindowDimensions();
	const contentWidth = width - 28;

	return (
		<View style={{ paddingHorizontal: 14 }}>
			<View style={{ position: 'relative', marginBottom: 28 }}>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					Interactives and
				</Typo>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					bonus system
				</Typo>
				<SlideAvatar style={{ position: 'relative', width: 102 }} />
			</View>

			<View
				style={{
					position: 'relative',
					borderRadius: 20,
					overflow: 'hidden',
					width: contentWidth,
					marginBottom: 28,
				}}
			>
				<Image
					source={require('../../assets/images/slider/slide2.png')}
					style={{ borderRadius: 20, width: '100%' }}
					resizeMode="cover"
				/>
				<Image
					source={require('../../assets/images/slider/stars.png')}
					style={{ position: 'absolute', right: 17, top: 12 }}
					resizeMode="cover"
				/>
			</View>

			<View style={{ gap: 12 }}>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					When you take part in quizzes, answer questions, and join the chats — you get likes and your rating
					grows.
				</Typo>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					Be active, be kind, and become a top student!
				</Typo>
			</View>
		</View>
	);
};

export default Slide2;
