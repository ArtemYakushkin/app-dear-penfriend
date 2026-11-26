import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Typo from './Typo';

const Header = ({ title = '', leftIcon = null, rightIcon = null, style = {} }) => {
	const { colors } = useTheme();
	const hasBothSides = leftIcon && rightIcon;

	return (
		<View
			style={[
				{
					width: '100%',
					alignItems: 'center',
					justifyContent: hasBothSides ? 'space-between' : 'flex-start',
					flexDirection: 'row',
					marginBottom: 10,
				},
				style,
			]}
		>
			{leftIcon && <View style={{ alignSelf: 'flex-start' }}>{leftIcon}</View>}
			{title && (
				<Typo
					size={32}
					weight="SemiBold"
					style={{
						paddingLeft: 20,
						width: leftIcon ? '82%' : '100%',
					}}
					color={colors.blackChange}
				>
					{title}
				</Typo>
			)}
			{rightIcon ? <View>{rightIcon}</View> : null}
		</View>
	);
};

export default Header;
