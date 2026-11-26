import React from 'react';
import { Image, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Typo from './Typo';

const QuizSuccessMessage = () => {
	const { colors } = useTheme();

	return (
		<View style={{ padding: 10, alignItems: 'center' }}>
			<View style={{ position: 'relative', width: '100%', height: 185, alignItems: 'center' }}>
				<Image
					source={require('../assets/images/robot/robby-funny.png')}
					style={{ width: 270, height: 270, position: 'absolute' }}
					resizeMode="contain"
				/>
			</View>

			<View
				style={{
					width: '100%',
					padding: 20,
					paddingTop: 26,
					marginBottom: 20,
					borderRadius: 10,
					borderTopWidth: 14,
					borderTopColor: colors.green,
					backgroundColor: colors.bgModal,
					// Для iOS
					shadowColor: '#000000',
					shadowOffset: { width: 0, height: 4 },
					shadowOpacity: 0.15,
					shadowRadius: 8,
					// Для Android
					elevation: 4,
				}}
			>
				<View style={{ alignItems: 'center' }}>
					<Image source={require('../assets/images/robot/star.png')} resizeMode="contain" />
				</View>
				<Typo size={24} weight="Bold" color={colors.green} style={{ textAlign: 'center', marginBottom: 10 }}>
					Congratulations!
				</Typo>
				<Typo size={18} color={colors.blackChange} style={{ textAlign: 'center' }}>
					This is the correct answer. You are very knowledgeable!
				</Typo>
			</View>
		</View>
	);
};

export default QuizSuccessMessage;
