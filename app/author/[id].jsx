import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const AuthorPage = () => {
	const { id } = useLocalSearchParams();

	return (
		<View style={styles.container}>
			<Text style={styles.text}>Автор поста с ID: {id}</Text>
		</View>
	);
};

export default AuthorPage;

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
