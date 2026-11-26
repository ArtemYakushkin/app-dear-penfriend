import { useEffect, useRef, useState } from 'react';
import { Animated, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';
import Typo from './Typo';

const CustomInput = ({
	value,
	onChangeText,
	errorMessage,
	placeholder,
	secureTextEntry = false,
	keyboardType = 'default',
	style = {},
}) => {
	const { colors } = useTheme();
	const [isFocused, setIsFocused] = useState(false);
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);

	const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

	useEffect(() => {
		Animated.timing(animatedIsFocused, {
			toValue: isFocused || value ? 1 : 0,
			duration: 200,
			useNativeDriver: false,
		}).start();
	}, [isFocused, value]);

	const labelTop = animatedIsFocused.interpolate({
		inputRange: [0, 1],
		outputRange: [20, 6],
	});

	const labelFontSize = animatedIsFocused.interpolate({
		inputRange: [0, 1],
		outputRange: [20, 12],
	});

	const labelColor = errorMessage ? colors.red : isFocused ? colors.grey : colors.black;

	return (
		<View style={[{ position: 'relative', width: '100%', gap: 6 }, style]}>
			<View
				style={{
					width: '100%',
					height: 64,
					borderRadius: 10,
					borderWidth: 1,
					justifyContent: 'center',
					flexDirection: 'row',
					paddingHorizontal: 16,
					backgroundColor: colors.bgInput,
					borderColor: errorMessage ? colors.red : isFocused ? colors.accent : colors.bgInput,
				}}
			>
				<Animated.Text
					style={{
						position: 'absolute',
						left: 16,
						fontWeight: '400',
						top: labelTop,
						fontSize: labelFontSize,
						color: labelColor,
						zIndex: 1,
						pointerEvents: 'none',
					}}
				>
					{placeholder}
				</Animated.Text>

				<TextInput
					style={{
						color: colors.blackChange,
						flex: 1,
						fontSize: 20,
						fontWeight: '400',
						paddingTop: 16,
					}}
					value={value}
					onChangeText={onChangeText}
					onFocus={() => setIsFocused(true)}
					onBlur={() => setIsFocused(false)}
					secureTextEntry={secureTextEntry && !isPasswordVisible}
					keyboardType={/** @type {import('react-native').KeyboardTypeOptions} */ (keyboardType)}
					autoCapitalize="none"
				/>
				{secureTextEntry && (
					<TouchableOpacity
						onPress={() => setIsPasswordVisible(!isPasswordVisible)}
						style={{ padding: 4, justifyContent: 'center', alignItems: 'center' }}
					>
						<MyIcon
							name={isPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
							size={22}
							color={colors.grey}
						/>
					</TouchableOpacity>
				)}
			</View>

			{errorMessage && (
				<View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
					<MyIcon name="faqs" size={14} color={colors.red} />
					<Typo size={12} color={colors.red}>
						{errorMessage}
					</Typo>
				</View>
			)}
		</View>
	);
};

export default CustomInput;
