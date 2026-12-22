import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';
import Anna from './Anna';
import Artem from './Artem';
import Nastya from './Nastya';

const Team = () => {
	const { colors } = useTheme();

	return (
		<View style={{ paddingVertical: 60, paddingHorizontal: 14 }}>
			<Typo size={40} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 24 }}>
				Our team
			</Typo>
			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center' }}>
				Meet the people who made this
			</Typo>
			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center' }}>
				platform with love, ideas — and many
			</Typo>
			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 30 }}>
				cups of coffee
			</Typo>

			<View style={{ gap: 30, alignItems: 'center' }}>
				<Anna />
				<Artem />
				<Nastya />
			</View>
		</View>
	);
};

export default Team;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#020617',
	},
	text: {
		color: '#fff',
		fontSize: 18,
	},
});
