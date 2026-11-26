import { TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';

const ButtonEditPost = ({ onPress = () => {}, style = {}, iconSize = 26 }) => {
	const { colors } = useTheme();

	return (
		<TouchableOpacity
			onPress={onPress}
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
			<MyIcon name="edit" color={colors.accent} />
		</TouchableOpacity>
	);
};

export default ButtonEditPost;
