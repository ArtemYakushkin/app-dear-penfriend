import React from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';
import SlideAvatar from './SlideAvatar';

const Slide1 = () => {
	const { colors } = useTheme();
	const { width } = useWindowDimensions();
	const contentWidth = width - 28;

	return (
		<View style={{ paddingHorizontal: 14 }}>
			<View style={{ position: 'relative', marginBottom: 28 }}>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					What is the
				</Typo>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					Dear Penfriend
				</Typo>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					project?
				</Typo>
				<SlideAvatar style={{ bottom: 6, right: 70 }} />
			</View>

			<View style={{ borderRadius: 20, overflow: 'hidden', width: contentWidth, marginBottom: 28 }}>
				<Image
					source={require('../../assets/images/slider/slide1.png')}
					style={{ borderRadius: 20, width: '100%' }}
					resizeMode="cover"
				/>
			</View>

			<View style={{ gap: 12 }}>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					Dear Penfriend is a Ukrainian platform that helps children from around the world learn English.
				</Typo>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					You can watch educational videos and images. You can comment, chat, learn new words, and get replies
					from teachers and other students.
				</Typo>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					It’s a safe and fun place to learn together.
				</Typo>
			</View>
		</View>
	);
};

export default Slide1;
