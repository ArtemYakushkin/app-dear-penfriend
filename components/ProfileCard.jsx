import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useProfilePage } from '../hooks/useProfilePage';
import { useAuthStore } from '../store/useAuthStore';
import { MyIcon } from './Icons';
import Typo from './Typo';

const ProfileCard = () => {
	const { colors } = useTheme();
	const { user } = useAuthStore();
	const { state, setState, author, publishAboutMe } = useProfilePage(user);
	const router = useRouter();
	const allowedEmails = process.env.EXPO_PUBLIC_ALLOWED_EMAILS?.split(',') || [];
	const isAllowed = author && allowedEmails.includes(author.email);

	return (
		<View style={{ backgroundColor: colors.bgProfile, paddingBottom: 30 }}>
			<View style={{ position: 'relative', width: '100%', height: 250, marginBottom: 22 }}>
				<Image
					source={state.cover ? { uri: state.cover } : require('../assets/images/cover-img.png')}
					style={{ width: '100%', height: 250 }}
					resizeMode="cover"
				/>

				<Pressable
					style={{
						position: 'absolute',
						top: 20,
						right: 16,
						width: 48,
						height: 48,
						backgroundColor: '#eff2f9cc',
						borderRadius: 10,
						alignItems: 'center',
						justifyContent: 'center',
					}}
					onPress={() => router.push('/settings')}
				>
					<MyIcon name="settings" size={38} />
				</Pressable>

				{isAllowed && (
					<Pressable
						style={{
							position: 'absolute',
							top: 78,
							right: 16,
							width: 48,
							height: 48,
							backgroundColor: '#eff2f9cc',
							borderRadius: 10,
							alignItems: 'center',
							justifyContent: 'center',
						}}
						onPress={() => router.push('/create')}
					>
						<MyIcon name="plus" size={38} color={colors.accent} />
					</Pressable>
				)}

				<View
					style={{
						position: 'absolute',
						bottom: -90,
						left: 14,
						width: 176,
						height: 176,
						borderRadius: 200,
						borderWidth: 5,
						borderColor: colors.white,
						overflow: 'hidden',
					}}
				>
					<Image
						source={state.avatar ? { uri: state.avatar } : require('../assets/images/avatarFalce.png')}
						style={{ width: '100%', height: '100%' }}
						resizeMode="cover"
					/>
				</View>
			</View>

			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'flex-end',
					gap: 14,
					paddingHorizontal: 24,
					marginBottom: 40,
				}}
			>
				{state.facebook && (
					<Pressable onPress={() => Linking.openURL(state.facebook)}>
						<Image source={require('../assets/images/SocialIcon/facebook.png')} />
					</Pressable>
				)}
				{state.instagram && (
					<Pressable onPress={() => Linking.openURL(state.instagram)}>
						<Image source={require('../assets/images/SocialIcon/instagram.png')} />
					</Pressable>
				)}
				{state.telegram && (
					<Pressable onPress={() => Linking.openURL(state.telegram)}>
						<Image source={require('../assets/images/SocialIcon/telegram.png')} />
					</Pressable>
				)}
			</View>

			<View
				style={{
					paddingHorizontal: 14,
					paddingBottom: 10,
					borderBottomColor: colors.grey,
					borderBottomWidth: 1,
				}}
			>
				<Typo size={40} weight="Bold" color={colors.blackChange}>
					{state.nickname}
				</Typo>
			</View>

			<View
				style={{
					paddingHorizontal: 14,
					paddingTop: 16,
					flexDirection: 'row',
					flexWrap: 'wrap',
					alignItems: 'flex-start',
					gap: 8,
				}}
			>
				<View
					style={{
						paddingVertical: 4,
						paddingHorizontal: 20,
						borderRadius: 100,
						backgroundColor: colors.bgPollQuiz,
						flexDirection: 'row',
						gap: 8,
					}}
				>
					<Typo size={20} color={colors.grey}>
						Country:
					</Typo>
					<Typo size={20} color={colors.blackChange}>
						{state.country}
					</Typo>
				</View>
				<View
					style={{
						paddingVertical: 4,
						paddingHorizontal: 20,
						borderRadius: 100,
						backgroundColor: colors.bgPollQuiz,
						flexDirection: 'row',
						gap: 8,
					}}
				>
					<Typo size={20} color={colors.grey}>
						Status:
					</Typo>
					<Typo size={20} color={colors.blackChange}>
						{state.profession}
					</Typo>
				</View>
			</View>
		</View>
	);
};

export default ProfileCard;
