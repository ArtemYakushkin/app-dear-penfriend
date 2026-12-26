import React from 'react';
import { Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { COUNTRIES, PROFESSIONS } from '../constants/editProfileConstants';
import { useTheme } from '../context/ThemeContext';
import { useEditProfile } from '../hooks/useEditProfile';
import { useAuthStore } from '../store/useAuthStore';
import Button from './Button';
import CustomInput from './CustomInput';
import CustomInputCountry from './CustomInputCountry';
import CustomInputProf from './CustomInputProf';
import CustomSocialInput from './CustomSocialInput';
import Header from './Header';
import ModalWrapper from './ModalWrapper';
import Typo from './Typo';

const EditProfileModal = ({ visible, onClose, profileState, setProfileState }) => {
	const { user } = useAuthStore();
	const { colors } = useTheme();

	const { form, errors, onChange, onTelegramChange, onAvatarChange, onCoverChange, onProfessionChange, onSave } =
		useEditProfile({
			isOpen: visible,
			user,
			initialData: profileState || {},
			onClose,
			setProfileState,
		});

	return (
		<Modal
			visible={visible}
			transparent={true}
			animationType="slide"
			statusBarTranslucent={true}
			onRequestClose={onClose}
		>
			<ModalWrapper onClose={onClose}>
				<KeyboardAvoidingView
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 60}
					style={{ flex: 1 }}
				>
					<Header title="Edit profile" />
					<ScrollView
						style={{ flex: 1, paddingHorizontal: 14 }}
						keyboardShouldPersistTaps="handled"
						showsVerticalScrollIndicator={false}
					>
						<Typo size={18} color={colors.grey} style={{ textAlign: 'center', marginBottom: 20 }}>
							Manage your personal information to keep it accurate and up to date
						</Typo>
						<View
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: 10,
							}}
						>
							<Typo size={20} weight="Bold" color={colors.blackChange}>
								Cover image
							</Typo>
							<Pressable onPress={onCoverChange}>
								<Typo size={16} weight="SemiBold" color={colors.accent}>
									Change
								</Typo>
								<View style={{ width: '100%', height: 1, backgroundColor: colors.accent }} />
							</Pressable>
						</View>
						<View
							style={{
								width: '100%',
								height: 167,
								borderRadius: 10,
								overflow: 'hidden',
								marginBottom: 20,
							}}
						>
							<Image
								source={form.cover ? { uri: form.cover } : require('../assets/images/cover-img.png')}
								style={{ width: '100%', height: 167 }}
								resizeMode="cover"
							/>
						</View>
						<View
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: 10,
							}}
						>
							<Typo size={20} weight="Bold" color={colors.blackChange}>
								Avatar
							</Typo>
							<Pressable onPress={onAvatarChange}>
								<Typo size={16} weight="SemiBold" color={colors.accent}>
									Change
								</Typo>
								<View style={{ width: '100%', height: 1, backgroundColor: colors.accent }} />
							</Pressable>
						</View>
						<View
							style={{
								width: 220,
								height: 220,
								borderRadius: 250,
								borderWidth: 8,
								borderColor: colors.white,
								overflow: 'hidden',
								// Для iOS
								shadowColor: '#000000',
								shadowOffset: { width: 0, height: 4 },
								shadowOpacity: 0.15,
								shadowRadius: 8,
								// Для Android
								elevation: 4,
								marginBottom: 20,
							}}
						>
							<Image
								source={
									form.avatar ? { uri: form.avatar } : require('../assets/images/avatarFalce.png')
								}
								style={{ width: 220, height: 220 }}
								resizeMode="cover"
							/>
						</View>

						<Typo size={20} weight="Bold" color={colors.blackChange} style={{ marginBottom: 10 }}>
							Information
						</Typo>

						<CustomInput
							placeholder="Nickname"
							value={form.nickname}
							onChangeText={onChange('nickname')}
							errorMessage={errors.nickname}
							keyboardType="default"
							style={{ marginBottom: 10 }}
						/>

						<CustomInputCountry
							placeholder="Country"
							value={form.country}
							countriesList={COUNTRIES}
							setCountry={onChange('country')}
							errorMessage={errors?.country || undefined}
							style={{ marginBottom: 10 }}
						/>

						<CustomInputProf
							placeholder="Your status"
							selectedProfession={form.profession}
							professions={PROFESSIONS}
							onSelect={onProfessionChange}
							errorMessage={errors?.profession || undefined}
							style={{ marginBottom: 20 }}
						/>

						<Typo size={20} weight="Bold" color={colors.blackChange} style={{ marginBottom: 10 }}>
							Contacts
						</Typo>

						<View style={{ gap: 10, marginBottom: 20 }}>
							<CustomSocialInput
								icon={require('../assets/images/SocialIcon/telegram.png')}
								value={form.telegram}
								onChangeText={onTelegramChange}
								placeholder="@Dear Penfriend"
								errorMessage={errors?.telegram || undefined}
							/>
							<CustomSocialInput
								icon={require('../assets/images/SocialIcon/instagram.png')}
								value={form.instagram}
								onChangeText={onChange('instagram')}
								placeholder="https://www.instagram.com/a..."
								errorMessage={errors?.instagram || undefined}
							/>
							<CustomSocialInput
								icon={require('../assets/images/SocialIcon/facebook.png')}
								value={form.facebook}
								onChangeText={onChange('facebook')}
								placeholder="https://www.facebook.com/an...."
								errorMessage={errors?.facebook || undefined}
							/>
						</View>
					</ScrollView>

					<View
						style={{
							paddingBottom: Platform.OS === 'ios' ? 16 : 56,
							paddingTop: 12,
							paddingHorizontal: 10,
							flexDirection: 'row',
							gap: 6,
						}}
					>
						<Button
							onPress={onClose}
							style={{
								flex: 1,
								paddingVertical: 10,
								backgroundColor: 'transparent',
								borderWidth: 1,
								borderColor: colors.accentChange,
							}}
						>
							<Typo size={24} weight="SemiBold" color={colors.accentChange}>
								Cancel
							</Typo>
						</Button>
						<Button
							onPress={onSave}
							style={{ flex: 1, paddingVertical: 10, borderWidth: 1, borderColor: colors.accentChange }}
						>
							<Typo size={24} weight="SemiBold" color={colors.white}>
								Save
							</Typo>
						</Button>
					</View>
				</KeyboardAvoidingView>
			</ModalWrapper>
		</Modal>
	);
};

export default EditProfileModal;
