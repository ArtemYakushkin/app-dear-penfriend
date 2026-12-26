import React, { useState } from 'react';
import { Image, Modal, ScrollView, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import ButtonBack from '../components/ButtonBack';
import EditProfileModal from '../components/EditProfileModal';
import Header from '../components/Header';
import { MyIcon } from '../components/Icons';
import ModalPopupWrapper from '../components/ModalPopupWrapper';
import ScreenWrapper from '../components/ScreenWrapper';
import Typo from '../components/Typo';
import UpdateCredentialsModal from '../components/UpdateCredentialsModal';
import { useTheme } from '../context/ThemeContext';
import { useProfilePage } from '../hooks/useProfilePage';
import { useAuthStore } from '../store/useAuthStore';

const Settings = () => {
	const { user, logout } = useAuthStore();
	const { state: profileState, setState: setProfileState } = useProfilePage(user);
	const { isDark, toggleTheme, colors } = useTheme();
	const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
	const [isCredentialsModalOpen, setCredentialsModalOpen] = useState(false);
	const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

	return (
		<ScreenWrapper>
			<Header title="Settings" leftIcon={<ButtonBack />} />

			<ScrollView showsVerticalScrollIndicator={false} style={{}}>
				<TouchableOpacity
					activeOpacity={0.8}
					onPress={() => setIsSettingsModalOpen(true)}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 12,
						paddingTop: 20,
						paddingBottom: 12,
						borderBottomWidth: 1,
						borderBottomColor: colors.grey,
					}}
				>
					<MyIcon name="information" size={30} color={colors.blackChange} />
					<Typo size={24} weight="Bold" color={colors.blackChange}>
						Edit profile information
					</Typo>
				</TouchableOpacity>

				<TouchableOpacity
					activeOpacity={0.8}
					onPress={() => setCredentialsModalOpen(true)}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 12,
						paddingTop: 20,
						paddingBottom: 12,
						borderBottomWidth: 1,
						borderBottomColor: colors.grey,
					}}
				>
					<MyIcon name="lock" size={30} color={colors.blackChange} />
					<Typo size={24} weight="Bold" color={colors.blackChange}>
						Update Credentials
					</Typo>
				</TouchableOpacity>

				<TouchableOpacity
					activeOpacity={0.8}
					onPress={toggleTheme}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 12,
						paddingTop: 20,
						paddingBottom: 12,
						borderBottomWidth: 1,
						borderBottomColor: colors.grey,
					}}
				>
					<MyIcon name={isDark ? 'sun' : 'moon'} size={30} color={colors.blackChange} />
					<Typo size={24} weight="Bold" color={colors.blackChange}>
						Change theme to {isDark ? 'light' : 'dark'}
					</Typo>
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() => setIsLogoutModalOpen(true)}
					activeOpacity={0.8}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 12,
						paddingTop: 20,
						paddingBottom: 12,
						borderBottomWidth: 1,
						borderBottomColor: colors.grey,
					}}
				>
					<MyIcon name={'logout'} size={30} color={colors.blackChange} />
					<Typo size={24} weight="Bold" color={colors.blackChange}>
						Logout
					</Typo>
				</TouchableOpacity>
			</ScrollView>

			<Modal
				visible={isLogoutModalOpen}
				transparent={true}
				animationType="fade"
				statusBarTranslucent={true}
				onRequestClose={() => setIsLogoutModalOpen(false)}
			>
				<ModalPopupWrapper onClose={() => setIsLogoutModalOpen(false)}>
					<View style={{ padding: 10, alignItems: 'center' }}>
						<View style={{ position: 'relative', width: '100%', height: 185, alignItems: 'center' }}>
							<Image
								source={require('../assets/images/robot/robby-base.png')}
								style={{ width: 270, height: 270, position: 'absolute' }}
								resizeMode="contain"
							/>
						</View>

						<View
							style={{
								width: '100%',
								padding: 20,
								paddingTop: 26,
								marginBottom: 20,
								borderRadius: 10,
								borderTopWidth: 14,
								borderTopColor: colors.accent,
								backgroundColor: colors.bgModal,
								// Для iOS
								shadowColor: '#000000',
								shadowOffset: { width: 0, height: 4 },
								shadowOpacity: 0.15,
								shadowRadius: 8,
								// Для Android
								elevation: 4,
							}}
						>
							<Typo size={18} color={colors.blackChange} style={{ textAlign: 'center' }}>
								Are you sure you want to log out of your account?
							</Typo>
						</View>

						<View style={{ flexDirection: 'row', gap: 10 }}>
							<Button onPress={() => logout()} style={{ paddingVertical: 14, paddingHorizontal: 36 }}>
								<Typo size={24} weight="SemiBold" color={colors.white}>
									Yes
								</Typo>
							</Button>
							<Button
								onPress={() => setIsLogoutModalOpen(false)}
								style={{
									paddingVertical: 14,
									paddingHorizontal: 36,
									backgroundColor: 'transparent',
									borderWidth: 1,
									borderColor: colors.accentChange,
								}}
							>
								<Typo size={24} weight="SemiBold" color={colors.accentChange}>
									No
								</Typo>
							</Button>
						</View>
					</View>
				</ModalPopupWrapper>
			</Modal>

			<EditProfileModal
				visible={isSettingsModalOpen}
				onClose={() => setIsSettingsModalOpen(false)}
				profileState={profileState}
				setProfileState={setProfileState}
			/>
			<UpdateCredentialsModal visible={isCredentialsModalOpen} onClose={() => setCredentialsModalOpen(false)} />
		</ScreenWrapper>
	);
};

export default Settings;
