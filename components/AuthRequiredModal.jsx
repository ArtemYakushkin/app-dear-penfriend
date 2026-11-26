import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Modal, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Button from './Button';
import ModalPopupWrapper from './ModalPopupWrapper';
import Typo from './Typo';

const AuthRequiredModal = ({
	visible = false,
	onClose = () => {},
	title = 'Please note',
	message = 'Please register or log in to the site to leave comments / likes / participate in interactives',
}) => {
	const { colors } = useTheme();
	const router = useRouter();

	const handleNavigate = (path) => {
		onClose();
		router.replace(path);
	};

	return (
		<Modal
			visible={visible}
			transparent={true}
			animationType="fade"
			statusBarTranslucent={true}
			onRequestClose={onClose}
		>
			<ModalPopupWrapper onClose={onClose}>
				<View style={{ padding: 10, alignItems: 'center' }}>
					<View style={{ position: 'relative', width: '100%', height: 185, alignItems: 'center' }}>
						<Image
							source={require('../assets/images/robot/robby-hello.png')}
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
						<Typo
							size={24}
							weight="Bold"
							color={colors.accent}
							style={{ textAlign: 'center', marginBottom: 10 }}
						>
							{title}
						</Typo>
						<Typo size={18} color={colors.blackChange} style={{ textAlign: 'center' }}>
							{message}
						</Typo>
					</View>

					<View style={{ flexDirection: 'row', gap: 10 }}>
						<Button
							onPress={() => handleNavigate('/login')}
							style={{ paddingVertical: 14, paddingHorizontal: 36 }}
						>
							<Typo size={24} weight="SemiBold" color={colors.white}>
								Sign in
							</Typo>
						</Button>
						<Button
							onPress={() => handleNavigate('/register')}
							style={{
								paddingVertical: 14,
								paddingHorizontal: 36,
								backgroundColor: 'transparent',
								borderWidth: 1,
								borderColor: colors.accentChange,
							}}
						>
							<Typo size={24} weight="SemiBold" color={colors.accentChange}>
								Register
							</Typo>
						</Button>
					</View>
				</View>
			</ModalPopupWrapper>
		</Modal>
	);
};

export default AuthRequiredModal;
