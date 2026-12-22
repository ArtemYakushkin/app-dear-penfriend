import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthStore } from '../store/useAuthStore';
import { showInfoToast } from '../utils/showToasts';
import Button from './Button';
import Typo from './Typo';

const HowItWorks = () => {
	const { user } = useAuthStore();
	const { colors } = useTheme();
	const router = useRouter();

	const handleRegisterClick = () => {
		if (user) {
			showInfoToast('You are already registered.');
			return;
		}
		router.push('/register');
	};

	return (
		<View style={{ overflow: 'hidden', backgroundColor: colors.bgSection, paddingVertical: 60 }}>
			<Image source={require('../assets/images/vectors/vector-how.png')} style={StyleSheet.absoluteFill} />

			<Typo size={40} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 90 }}>
				How it works
			</Typo>

			<View style={{ alignItems: 'center' }}>
				<View
					style={{
						position: 'relative',
						backgroundColor: colors.bgHowSection,
						borderRadius: 20,
						borderWidth: 2,
						borderColor: colors.white,
						padding: 20,
						width: 242,
						transform: [{ rotate: '-2deg' }],
						marginRight: 20,
						marginBottom: 40,
					}}
				>
					<Typo size={16} color={colors.blackChange}>
						Sign up — it's quick and easy. Read fun posts and watch interesting videos.
					</Typo>
					<View
						style={{
							position: 'absolute',
							top: -20,
							left: 20,
							width: 90,
							backgroundColor: colors.orange,
							borderRadius: 100,
							paddingHorizontal: 16,
							paddingVertical: 5,
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<Typo size={22} weight="Bold" color={colors.white}>
							Step 1
						</Typo>
					</View>
					<Image
						source={require('../assets/images/howItWorks/step1.png')}
						style={{ position: 'absolute', top: -70, right: -60 }}
					/>
				</View>

				<View
					style={{
						position: 'relative',
						backgroundColor: colors.bgHowSection,
						borderRadius: 20,
						borderWidth: 2,
						borderColor: colors.white,
						padding: 20,
						width: 242,
						transform: [{ rotate: '4deg' }],
						marginLeft: 50,
						marginBottom: 40,
					}}
				>
					<Typo size={16} color={colors.blackChange}>
						Like, comment, and chat with children from other countries. Share your ideas and learn new
						words.
					</Typo>
					<View
						style={{
							position: 'absolute',
							top: -20,
							right: 20,
							width: 90,
							backgroundColor: colors.orange,
							borderRadius: 100,
							paddingHorizontal: 16,
							paddingVertical: 5,
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<Typo size={22} weight="Bold" color={colors.white}>
							Step 2
						</Typo>
					</View>
					<Image
						source={require('../assets/images/howItWorks/step2.png')}
						style={{ position: 'absolute', top: -15, left: -65 }}
					/>
				</View>

				<View
					style={{
						position: 'relative',
						backgroundColor: colors.blue,
						borderRadius: 20,
						borderWidth: 2,
						borderColor: colors.white,
						padding: 20,
						width: 242,
						transform: [{ rotate: '-2deg' }],
						marginRight: 50,
						marginBottom: 40,
					}}
				>
					<Typo size={16} color={colors.blackChange}>
						Get support from others, grow your confidence, enjoy learning and making friends.
					</Typo>
					<View
						style={{
							position: 'absolute',
							top: -20,
							left: 20,
							width: 90,
							backgroundColor: colors.orange,
							borderRadius: 100,
							paddingHorizontal: 16,
							paddingVertical: 5,
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<Typo size={22} weight="Bold" color={colors.white}>
							Step 3
						</Typo>
					</View>
					<Image
						source={require('../assets/images/howItWorks/step3.png')}
						style={{ position: 'absolute', top: -20, right: -85 }}
					/>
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
		</View>
	);
};

export default HowItWorks;
