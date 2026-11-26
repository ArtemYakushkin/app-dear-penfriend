import { BlurView } from 'expo-blur';
import { Dimensions, Platform, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ModalPopupWrapper = ({ style = {}, children, onClose }) => {
	const { colors, isDark } = useTheme();
	const { height } = Dimensions.get('window');
	const paddingTop = Platform.OS === 'ios' ? height * 0.06 : 50;
	const paddingBottom = Platform.OS === 'ios' ? height * 0.06 : 50;

	return (
		<View
			style={{
				flex: 1,
				width: '100%',
				height: '100%',
				justifyContent: 'center',
				alignItems: 'center',
				paddingHorizontal: 20,
				paddingTop,
				paddingBottom,
			}}
		>
			<TouchableWithoutFeedback onPress={onClose}>
				{Platform.OS === 'ios' ? (
					<BlurView intensity={40} tint={isDark ? 'dark' : 'light'} style={[StyleSheet.absoluteFill]} />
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
						width: '100%',
						backgroundColor: colors.bgModal,
						borderRadius: 16,
						overflow: 'hidden',
						paddingVertical: 10,
						// iOS
						shadowColor: colors.accent,
						shadowOffset: { width: 0, height: 4 },
						shadowOpacity: 0.15,
						shadowRadius: 16,
						// Android:
						elevation: 8,
					},
					style,
				]}
			>
				{children}
			</View>
		</View>
	);
};

export default ModalPopupWrapper;
