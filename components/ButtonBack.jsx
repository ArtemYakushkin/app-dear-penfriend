import { useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';

const ButtonBack = ({ style = {}, iconSize = 26 }) => {
	const router = useRouter();

	const { colors } = useTheme();

	return (
		<TouchableOpacity
			onPress={() => {
				if (router.canGoBack()) {
					router.back();
				} else {
					router.replace('/(tabs)');
				}
			}}
			activeOpacity={0.8}
			style={{
				width: 45,
				height: 45,
				borderRadius: 12,
				justifyContent: 'center',
				alignItems: 'center',
				borderWidth: 1.2,
				borderColor: colors.accent,
			}}
		>
			<MyIcon name="arrow-back" color={colors.accent} />
		</TouchableOpacity>
	);
};

export default ButtonBack;
