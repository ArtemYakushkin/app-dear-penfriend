import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { useEffect } from 'react';
import FlashMessage from 'react-native-flash-message';
import Loader from '../components/Loader';
import { ThemeProvider } from '../context/ThemeContext';
import { useAuthStore } from '../store/useAuthStore';

export default function RootLayout() {
	const init = useAuthStore((s) => s.init);

	const [loaded] = useFonts({
		Nunito400: require('../assets/fonts/nunito-sans-latin-400-normal.ttf'),
		Nunito600: require('../assets/fonts/nunito-sans-latin-600-normal.ttf'),
		Nunito700: require('../assets/fonts/nunito-sans-latin-700-normal.ttf'),
	});

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	useEffect(() => {
		const unsubscribe = init();
		return () => unsubscribe();
	}, [init]);

	if (!loaded) {
		return <Loader />;
	}

	return (
		<ThemeProvider>
			<Stack id="MainStack" screenOptions={{ headerShown: false }}>
				<Stack.Screen name="index" />
				<Stack.Screen name="login" />
				<Stack.Screen name="register" />
				{/* <Stack.Screen name="privacy" /> */}
				<Stack.Screen name="(tabs)" />
			</Stack>

			<FlashMessage
				position="top"
				floating={true}
				titleStyle={{ fontSize: 18, fontWeight: 'bold' }}
				textStyle={{ fontSize: 14 }}
				duration={3500}
				style={{ marginTop: 40 }}
			/>
		</ThemeProvider>
	);
}
