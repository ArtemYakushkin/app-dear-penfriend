import React, { useState } from 'react';
import { Modal, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { isEnglishOnly } from '../utils/englishValidators';
import Button from './Button';
import CustomInput from './CustomInput';
import ModalPopupWrapper from './ModalPopupWrapper';
import Typo from './Typo';

const EditModal = ({ visible, text, onTextChange, onSave, onCancel }) => {
	const { colors } = useTheme();
	const [error, setError] = useState('');

	const handleSave = () => {
		const currentText = text ?? '';

		if (!currentText.trim()) {
			setError('Comment cannot be empty.');
			return;
		}
		if (!isEnglishOnly(currentText)) {
			setError('Only English characters are allowed.');
			return;
		}
		onSave();
	};

	return (
		<Modal
			visible={visible}
			transparent={true}
			animationType="fade"
			statusBarTranslucent={true}
			onRequestClose={onCancel}
		>
			<ModalPopupWrapper onClose={onCancel}>
				<View style={{ padding: 10, alignItems: 'center' }}>
					<CustomInput
						placeholder="Edit comment"
						value={text}
						onChangeText={(newText) => {
							onTextChange(newText);
							if (error) setError('');
						}}
						errorMessage={error}
						keyboardType="default"
						style={{ marginBottom: 18 }}
					/>
					<View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
						<Button onPress={handleSave} style={{ flex: 1 }}>
							<Typo size={25} weight="SemiBold" color={colors.white}>
								Save
							</Typo>
						</Button>
						<Button
							onPress={onCancel}
							style={{
								flex: 1,
								backgroundColor: 'transparent',
								borderWidth: 2,
								borderColor: colors.accent,
							}}
						>
							<Typo size={25} weight="SemiBold" color={colors.accent}>
								Cancel
							</Typo>
						</Button>
					</View>
				</View>
			</ModalPopupWrapper>
		</Modal>
	);
};

export default EditModal;
