// import React from 'react';
// import { View } from 'react-native';
// import { useTheme } from '../context/ThemeContext';
// import { MyIcon } from './Icons';
// import Typo from './Typo';

// const InfoBoard = ({ message, style = {} }) => {
// 	const { colors } = useTheme();
// 	return (
// 		<View
// 			style={{
// 				width: 250,
// 				paddingVertical: 12,
// 				paddingRight: 8,
// 				paddingLeft: 6,
// 				borderRadius: 10,
// 				backgroundColor: colors.bgToolbar,
// 				borderLeftWidth: 7,
// 				borderLeftColor: colors.accent,
// 				flexDirection: 'row',
// 				alignItems: 'center',
// 				gap: 10,
// 			}}
// 		>
// 			<MyIcon name="faqs" color={colors.accent} />
// 			<Typo size={18} color={colors.accent}>
// 				{message}
// 			</Typo>
// 		</View>
// 	);
// };

// export default InfoBoard;

import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';
import Typo from './Typo';

const InfoBoard = ({ message, color, style = {} }) => {
	const { colors } = useTheme();
	const activeColor = color || colors.accent;

	return (
		<View
			style={[
				{
					width: 250,
					paddingVertical: 12,
					paddingRight: 8,
					paddingLeft: 6,
					borderRadius: 10,
					backgroundColor: colors.bgToolbar,
					borderLeftWidth: 7,
					borderLeftColor: activeColor,
					flexDirection: 'row',
					alignItems: 'center',
					gap: 10,
				},
				style,
			]}
		>
			<MyIcon name="faqs" color={activeColor} />
			<Typo size={18} color={activeColor}>
				{message}
			</Typo>
		</View>
	);
};

export default InfoBoard;
