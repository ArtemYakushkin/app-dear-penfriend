import React from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';
import SlideAvatar from './SlideAvatar';

const Slide3 = () => {
	const { colors } = useTheme();
	const { width } = useWindowDimensions();
	const contentWidth = width - 28;

	return (
		<View style={{ paddingHorizontal: 14 }}>
			<View style={{ position: 'relative', marginBottom: 28 }}>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					Advantages of
				</Typo>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					the platform
				</Typo>
				<SlideAvatar style={{ position: 'relative', width: 102 }} />
			</View>

			<View
				style={{
					borderRadius: 20,
					overflow: 'hidden',
					width: contentWidth,
					marginBottom: 28,
				}}
			>
				<Image
					source={require('../../assets/images/slider/slide3.png')}
					style={{ borderRadius: 20, width: '100%' }}
					resizeMode="cover"
				/>
			</View>

			<View style={{ gap: 12 }}>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					Easy to use, interesting videos and pictures, fun games and tasks. Discuss topics and make friends
					from other countries. Talk and learn English in real chats.
				</Typo>
			</View>
		</View>
	);
};

export default Slide3;
