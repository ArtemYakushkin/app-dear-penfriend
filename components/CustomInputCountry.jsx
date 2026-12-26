import { useEffect, useRef, useState } from 'react';
import { Animated, Keyboard, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Header from './Header';
import { MyIcon } from './Icons';
import ModalWrapper from './ModalWrapper';
import Typo from './Typo';

const CustomInputCountry = ({ value, countriesList, setCountry, errorMessage, placeholder, style = {} }) => {
	const { colors } = useTheme();
	const [isFocused, setIsFocused] = useState(false);
	const [modalVisible, setModalVisible] = useState(false);
	const [searchText, setSearchText] = useState('');
	const [isSearchFocused, setIsSearchFocused] = useState(false);

	const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

	useEffect(() => {
		Animated.timing(animatedIsFocused, {
			toValue: isFocused || value ? 1 : 0,
			duration: 200,
			useNativeDriver: false,
		}).start();
	}, [isFocused, value]);

	const filteredCountries = countriesList.filter((c) => c.label.toLowerCase().includes(searchText.toLowerCase()));

	const handleSelect = (c) => {
		setCountry(c.label);
		setModalVisible(false);
		setSearchText('');
		Keyboard.dismiss();
	};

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
		<View style={{ position: 'relative', width: '100%', gap: 6 }}>
			<TouchableOpacity
				activeOpacity={0.9}
				onPress={() => {
					Keyboard.dismiss();
					setModalVisible(true);
				}}
				style={[
					{
						width: '100%',
						height: 64,
						borderRadius: 10,
						borderWidth: 1,
						justifyContent: 'center',
						paddingHorizontal: 16,
						backgroundColor: colors.bgInput,
						borderColor: errorMessage ? colors.red : isFocused ? colors.accent : colors.bgInput,
					},
					style,
				]}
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
					}}
				>
					{placeholder}
				</Animated.Text>
				<Text
					style={{
						color: colors.blackChange,
						flex: 1,
						fontSize: 20,
						fontWeight: '400',
						paddingTop: 24,
					}}
				>
					{value}
				</Text>
			</TouchableOpacity>

			<Modal
				visible={modalVisible}
				transparent={true}
				animationType="slide"
				statusBarTranslucent={true}
				onRequestClose={() => setModalVisible(false)}
			>
				<ModalWrapper onClose={() => setModalVisible(false)}>
					<View style={{ flex: 1 }}>
						<Header title="Select country" />

						<View style={{ marginHorizontal: 10, marginBottom: 14 }}>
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
									borderColor: isSearchFocused ? colors.accent : colors.bgInput,
								}}
							>
								<TextInput
									style={{
										flex: 1,
										color: colors.blackChange,
										fontSize: 20,
										fontWeight: '400',
									}}
									placeholder="Search country..."
									placeholderTextColor={colors.grey}
									value={searchText}
									onChangeText={setSearchText}
									onFocus={() => setIsSearchFocused(true)}
									onBlur={() => setIsSearchFocused(false)}
								/>
							</View>
						</View>

						{/* Список стран */}
						<ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
							{filteredCountries.map((item) => (
								<View
									key={item.value}
									style={{
										paddingHorizontal: 10,
									}}
								>
									<TouchableOpacity
										style={{
											paddingVertical: 18,
											paddingHorizontal: 6,
											borderBottomWidth: 0.5,
											borderBottomColor: colors.grey,
											opacity: 0.8,
										}}
										activeOpacity={0.7}
										onPress={() => handleSelect(item)}
									>
										<Typo size={16} color={colors.blackChange}>
											{item.label}
										</Typo>
									</TouchableOpacity>
								</View>
							))}
						</ScrollView>
					</View>
				</ModalWrapper>
			</Modal>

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

export default CustomInputCountry;
