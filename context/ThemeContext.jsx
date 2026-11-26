import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';
import { darkColors, lightColors } from '../constants/theme';

const THEME_KEY = '@app_theme';

const ThemeContext = createContext({
	theme: 'dark',
	colors: darkColors,
	isDark: true,
	toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState('dark');

	useEffect(() => {
		AsyncStorage.getItem(THEME_KEY).then((saved) => {
			if (saved === 'light' || saved === 'dark') {
				setTheme(saved);
			}
		});
	}, []);

	const toggleTheme = () => {
		const next = theme === 'dark' ? 'light' : 'dark';
		setTheme(next);
		AsyncStorage.setItem(THEME_KEY, next);
	};

	const colors = theme === 'light' ? lightColors : darkColors;

	return (
		<ThemeContext.Provider value={{ theme, colors, isDark: theme === 'dark', toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

export const useTheme = () => useContext(ThemeContext);
