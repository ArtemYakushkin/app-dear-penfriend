import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { auth } from '../service/firebase';
import { showErrorToast, showSuccessToast } from '../utils/showToasts';
import Button from './Button';
import CustomInput from './CustomInput';
import Header from './Header';
import ModalWrapper from './ModalWrapper';
import Typo from './Typo';

const UpdateCredentialsModal = ({ visible, onClose }) => {
	const { colors } = useTheme();
	const [oldPassword, setOldPassword] = useState('');
	const [newPassword, setNewPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
	const [isSubmitting, setIsSubmitting] = useState(false);

	const timeoutRef = useRef(/** @type {ReturnType<typeof setTimeout> | null} */ (null));

	useEffect(() => {
		return () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	const resetForm = () => {
		setOldPassword('');
		setNewPassword('');
		setConfirmPassword('');
		setErrors({});
		setIsSubmitting(false);
	};

	const handleClose = () => {
		if (isSubmitting) return;
		resetForm();
		onClose?.();
	};

	const handleUpdatePassword = async () => {
		if (isSubmitting) return;

		const currentUser = auth.currentUser;
		/** @type {Record<string, string>} */
		const newErrors = {};

		if (!currentUser || !currentUser.email) {
			newErrors.general = 'Error: User is not authenticated';
		}

		if (!oldPassword) {
			newErrors.oldPassword = 'Enter your current password';
		}

		if (!newPassword) {
			newErrors.newPassword = 'Please enter a new password';
		} else if (newPassword.length < 6) {
			newErrors.newPassword = 'Password must be at least 6 characters';
		}

		if (!confirmPassword) {
			newErrors.confirmPassword = 'Confirm the new password';
		} else if (newPassword !== confirmPassword) {
			newErrors.confirmPassword = 'The passwords do not match';
		}

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		setErrors({});
		setIsSubmitting(true);

		try {
			const credential = EmailAuthProvider.credential(currentUser.email, oldPassword);
			await reauthenticateWithCredential(currentUser, credential);
			await updatePassword(currentUser, newPassword);

			showSuccessToast('Password updated successfully!');
			timeoutRef.current = setTimeout(() => {
				resetForm();
				onClose?.();
			}, 1500);
		} catch (error) {
			const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : '';
			const message =
				error && typeof error === 'object' && 'message' in error
					? String(error.message)
					: 'Failed to update password';

			showErrorToast(message);

			/** @type {Record<string, string>} */
			const errorMessage = {};
			if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
				errorMessage.oldPassword = 'Incorrect current password';
			} else if (code === 'auth/weak-password') {
				errorMessage.newPassword = 'The password is too weak';
			} else if (code === 'auth/too-many-requests') {
				errorMessage.general = 'Too many attempts. Try again later.';
			} else {
				errorMessage.general = message;
			}

			setErrors(errorMessage);
		} finally {
			setIsSubmitting(false);
		}
	};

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
					<Header title="Update credentials" />
					<ScrollView
						style={{ flex: 1, paddingHorizontal: 14 }}
						keyboardShouldPersistTaps="handled"
						showsVerticalScrollIndicator={false}
					>
						{errors.general ? (
							<Typo size={14} color={colors.red}>
								{errors.general}
							</Typo>
						) : null}

						<CustomInput
							placeholder="Current password"
							value={oldPassword}
							onChangeText={setOldPassword}
							secureTextEntry={true}
							errorMessage={errors.oldPassword}
							style={{ marginBottom: 10 }}
						/>
						<CustomInput
							placeholder="New password (min. 6 characters)"
							value={newPassword}
							onChangeText={setNewPassword}
							secureTextEntry={true}
							errorMessage={errors.newPassword}
							style={{ marginBottom: 10 }}
						/>
						<CustomInput
							placeholder="Confirm new password"
							value={confirmPassword}
							onChangeText={setConfirmPassword}
							secureTextEntry={true}
							errorMessage={errors.confirmPassword}
							style={{ marginBottom: 10 }}
						/>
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
							onPress={handleClose}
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
							onPress={handleUpdatePassword}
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

export default UpdateCredentialsModal;
