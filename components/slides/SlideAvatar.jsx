import React from 'react';
import { Image, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';

const SlideAvatar = ({ style }) => {
	const { colors } = useTheme();

	return (
		<View
			style={[
				{
					position: 'absolute',
					paddingVertical: 6,
					paddingHorizontal: 8,
					borderRadius: 100,
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'center',
					backgroundColor: colors.bgToolbar,
				},
				style,
			]}
		>
			<View
				style={{
					width: 28,
					height: 28,
					borderRadius: 100,
					borderColor: colors.white,
					borderWidth: 1,
					alignItems: 'center',
				}}
			>
				<Typo size={40} color={colors.white} style={{ marginTop: -10 }}>
					+
				</Typo>
			</View>
			<Image
				source={require('../../assets/images/slider/avatar1.png')}
				style={{ width: 28, height: 28, zIndex: 1, marginLeft: -8 }}
			/>
			<Image
				source={require('../../assets/images/slider/avatar2.png')}
				style={{ width: 28, height: 28, zIndex: 1, marginLeft: -8 }}
			/>
			<Image
				source={require('../../assets/images/slider/avatar3.png')}
				style={{ width: 28, height: 28, zIndex: 1, marginLeft: -8 }}
			/>
		</View>
	);
};

export default SlideAvatar;
