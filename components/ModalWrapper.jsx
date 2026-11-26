import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { Platform, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ModalWrapper = ({ style = {}, children, onClose }) => {
	const router = useRouter();
	const { colors, isDark } = useTheme();

	const handleClose = () => {
		if (onClose) {
			onClose();
		} else {
			router.back();
		}
	};

	return (
		<View style={{ flex: 1, width: '100%', height: '100%', justifyContent: 'flex-end' }}>
			<TouchableWithoutFeedback onPress={handleClose}>
				{Platform.OS === 'ios' ? (
					<BlurView intensity={40} tint="dark" style={[StyleSheet.absoluteFill]} />
				) : (
					<View
						style={[
							StyleSheet.absoluteFill,
							{ backgroundColor: isDark ? 'rgba(0, 0, 0, 0.65)' : 'rgba(221, 221, 221, 0.8)' },
						]}
					/>
				)}
			</TouchableWithoutFeedback>

			<View
				style={[
					{
						height: '85%',
						width: '100%',
						backgroundColor: colors.bgModal,
						borderTopLeftRadius: 30,
						borderTopRightRadius: 30,
						overflow: 'hidden',
					},
					style,
				]}
			>
				<View
					style={{
						width: 50,
						height: 4,
						backgroundColor: colors.grey,
						borderRadius: 5,
						alignSelf: 'center',
						marginTop: 12,
						marginBottom: 20,
					}}
				/>
				{children}
			</View>
		</View>
	);
};

export default ModalWrapper;
