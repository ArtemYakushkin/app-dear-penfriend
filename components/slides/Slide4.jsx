import { useRouter } from 'expo-router';
import React from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';
import { showInfoToast } from '../../utils/showToasts';
import Button from '../Button';
import Typo from '../Typo';
import SlideAvatar from './SlideAvatar';

const Slide4 = () => {
	const { user } = useAuthStore();
	const { colors } = useTheme();
	const { width } = useWindowDimensions();
	const contentWidth = width - 28;
	const router = useRouter();

	const handleRegisterClick = () => {
		if (user) {
			showInfoToast('You are already registered.');
			return;
		}
		router.push('/register');
	};

	return (
		<View style={{ paddingHorizontal: 14 }}>
			<View style={{ position: 'relative', marginBottom: 28 }}>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					Join today and
				</Typo>
				<Typo size={48} weight="Bold" color={colors.blackChange}>
					make friends!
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
					source={require('../../assets/images/slider/slide4.png')}
					style={{ borderRadius: 20, width: '100%' }}
					resizeMode="cover"
				/>
			</View>

			<View style={{ gap: 12, marginBottom: 28 }}>
				<Typo size={20} weight="Bold" color={colors.blackChange}>
					Join thousands of students and teachers from around the world! Learn English with fun, talk with
					others, and enjoy the journey. Sign up — it’s easy to start!
				</Typo>
			</View>

			<Button
				onPress={() => handleRegisterClick()}
				style={{ width: 147, paddingVertical: 14, paddingHorizontal: 36 }}
			>
				<Typo size={24} weight="SemiBold" color={colors.white}>
					Register
				</Typo>
			</Button>
		</View>
	);
};

export default Slide4;
