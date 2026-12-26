import { useState } from 'react';
import { Image, TextInput, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Typo from './Typo';

const CustomSocialInput = ({
	icon,
	value = '',
	onChangeText,
	placeholder,
	errorMessage,
	style = {},
	inputStyle = {},
}) => {
	const { colors } = useTheme();
	const [isFocused, setIsFocused] = useState(false);

	const borderColor = errorMessage ? colors.red : isFocused ? colors.accent : colors.grey;

	return (
		<View style={[{ width: '100%', gap: 6 }, style]}>
			<View
				style={{
					width: '100%',
					minHeight: 48,
					flexDirection: 'row',
					alignItems: 'center',
					gap: 10,
				}}
			>
				<Image source={icon} style={{ width: 30, height: 30 }} resizeMode="contain" />
				<TextInput
					value={value}
					onChangeText={onChangeText}
					placeholder={placeholder}
					placeholderTextColor={colors.grey}
					autoCapitalize="none"
					autoCorrect={false}
					keyboardType="url"
					onFocus={() => setIsFocused(true)}
					onBlur={() => setIsFocused(false)}
					style={[
						{
							flex: 1,
							color: colors.blackChange,
							fontSize: 16,
							backgroundColor: colors.bgInput,
							borderRadius: 10,
							paddingHorizontal: 16,
							borderColor: errorMessage ? colors.red : isFocused ? colors.accent : colors.bgInput,
							borderWidth: 1,
						},
						inputStyle,
					]}
				/>
			</View>

			{errorMessage ? (
				<Typo size={12} color={colors.red}>
					{errorMessage}
				</Typo>
			) : null}
		</View>
	);
};

export default CustomSocialInput;
