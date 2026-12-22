import { Dimensions, Image, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { height } = Dimensions.get('window');

const ScreenWrapper = ({ style = {}, children, paddingHorizontal = 10 }) => {
	const { isDark } = useTheme();

	const paddingTop = Platform.OS === 'ios' ? height * 0.06 : 50;

	const lightBG = require('../assets/images/background/background.png');
	const darkBG = require('../assets/images/background/background-dark.png');

	return (
		<View style={{ paddingTop, flex: 1, paddingHorizontal }}>
			<Image source={isDark ? darkBG : lightBG} style={StyleSheet.absoluteFill} />
			<StatusBar barStyle="light-content" translucent={true} backgroundColor="transparent" />
			<View style={[{ flex: 1 }, style]}>{children}</View>
		</View>
	);
};

export default ScreenWrapper;
