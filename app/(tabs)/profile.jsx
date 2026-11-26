import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Loader from '../../components/Loader';
import Typo from '../../components/Typo';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';

const Profile = () => {
	const { user, loading, logout } = useAuthStore();
	const router = useRouter();
	const { isDark, toggleTheme, colors } = useTheme();

	useEffect(() => {
		if (!loading && !user) {
			// Если пользователь не залогинен — отправляем его на экран логина вне табов
			router.replace('/login');
		}
	}, [user, loading]);

	if (loading || !user) {
		return <Loader />;
	}

	return (
		<View style={styles.container}>
			<TouchableOpacity style={{ position: 'absolute', zIndex: 100, left: 50, top: 50 }} onPress={toggleTheme}>
				{isDark ? (
					<Typo color={colors.accent} size={30}>
						Light
					</Typo>
				) : (
					<Typo color={colors.accent} size={30}>
						Dark
					</Typo>
				)}
			</TouchableOpacity>

			<Typo color={colors.red} size={40}>
				{user.displayName}
			</Typo>

			<TouchableOpacity
				style={{ position: 'absolute', zIndex: 100, left: 200, top: 50 }}
				onPress={() => logout()}
			>
				<Typo color={colors.accent} size={30}>
					Exit
				</Typo>
			</TouchableOpacity>
		</View>
	);
};

export default Profile;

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
