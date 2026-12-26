import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const CreatePost = () => {
	return (
		<View style={styles.container}>
			<Text style={styles.text}>CreatePost</Text>
		</View>
	);
};

export default CreatePost;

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
