import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const EditPost = () => {
	const { postId } = useLocalSearchParams();
	return (
		<View style={styles.container}>
			<Text style={styles.text}>EditPost {postId}</Text>
		</View>
	);
};

export default EditPost;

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
