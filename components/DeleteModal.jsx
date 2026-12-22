import React from 'react';
import { Modal, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Button from './Button';
import ModalPopupWrapper from './ModalPopupWrapper';
import Typo from './Typo';

const DeleteModal = ({ visible, onConfirm, onCancel }) => {
	const { colors } = useTheme();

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
					<Typo
						size={20}
						weight="SemiBold"
						color={colors.blackChange}
						style={{ marginBottom: 18, textAlign: 'center' }}
					>
						Are you sure you want to delete this message?
					</Typo>

					<View style={{ flexDirection: 'row', gap: 10, width: '100%' }}>
						<Button onPress={onConfirm} style={{ flex: 1 }}>
							<Typo size={25} weight="SemiBold" color={colors.white}>
								Yes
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
								No
							</Typo>
						</Button>
					</View>
				</View>
			</ModalPopupWrapper>
		</Modal>
	);
};

export default DeleteModal;
