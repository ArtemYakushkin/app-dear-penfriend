import { useEffect, useRef, useState } from 'react';
import { Animated, Keyboard, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Header from './Header';
import ModalWrapper from './ModalWrapper';
import Typo from './Typo';

const CustomInputProf = ({ selectedProfession, professions, onSelect, errorMessage, placeholder, style = {} }) => {
	const { colors } = useTheme();
	const [modalVisible, setModalVisible] = useState(false);
	const [isFocused, setIsFocused] = useState(false);

	const animatedIsFocused = useRef(new Animated.Value(selectedProfession ? 1 : 0)).current;

	useEffect(() => {
		Animated.timing(animatedIsFocused, {
			toValue: selectedProfession ? 1 : 0,
			duration: 200,
			useNativeDriver: false,
		}).start();
	}, [selectedProfession]);

	const handleSelect = (profession) => {
		onSelect(profession);
		setModalVisible(false);
		setIsFocused(false);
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
					{selectedProfession}
				</Text>
			</TouchableOpacity>

			<Modal
				visible={modalVisible}
				transparent={true}
				animationType="slide"
				statusBarTranslucent={true}
				onRequestClose={() => setModalVisible(false)}
			>
				<ModalWrapper style={{ height: '55%' }} onClose={() => setModalVisible(false)}>
					<View style={{ flex: 1 }}>
						<Header title="Select status" />

						<ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
							{professions.map((item, index) => (
								<View
									key={index}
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
											{item}
										</Typo>
									</TouchableOpacity>
								</View>
							))}
						</ScrollView>
					</View>
				</ModalWrapper>
			</Modal>
		</View>
	);
};

export default CustomInputProf;
