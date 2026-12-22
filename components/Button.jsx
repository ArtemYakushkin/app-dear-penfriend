import { TouchableOpacity, View } from 'react-native';
import { colors } from '../constants/theme';
import Loader from './Loader';

const Button = ({ style = {}, onPress, loading = false, children, ...props }) => {
	if (loading) {
		return (
			<View
				style={[
					{
						paddingVertical: 20,
						justifyContent: 'center',
						alignItems: 'center',
					},
					style,
				]}
			>
				<Loader />
			</View>
		);
	}

	return (
		<TouchableOpacity
			onPress={onPress}
			activeOpacity={0.8}
			style={[
				{
					paddingVertical: 20,
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: colors.accent,
					borderRadius: 60,
				},
				style,
			]}
			{...props}
		>
			{children}
		</TouchableOpacity>
	);
};

export default Button;
