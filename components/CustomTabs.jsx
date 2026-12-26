import { router } from 'expo-router';
import { Image, Platform, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthStore } from '../store/useAuthStore';
import { MyIcon } from './Icons';

const hexToRgba = (hex, alpha = 0.75) => {
	if (!hex || !hex.startsWith('#')) return hex;
	const clean = hex.replace('#', '');
	const r = parseInt(clean.substring(0, 2), 16);
	const g = parseInt(clean.substring(2, 4), 16);
	const b = parseInt(clean.substring(4, 6), 16);
	return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const CustomTabs = (props) => {
	const { state, colors: propColors } = props;
	const { user } = useAuthStore();
	const { colors: contextColors } = useTheme();
	const colors = propColors || contextColors;
	const routes = state?.routes || [];

	const renderIcon = (routeName, isFocused) => {
		const iconColor = isFocused ? colors.accent : colors.accent;
		switch (routeName) {
			case 'index':
				return user ? (
					<Image
						source={require('../assets/images/LogoDP.png')}
						style={{ width: 38, height: 36 }}
						resizeMode="contain"
					/>
				) : (
					<MyIcon name="posts" size={28} color={iconColor} />
				);
			case 'notification':
				return <MyIcon name="notification" size={28} color={iconColor} />;
			case 'about':
				return <MyIcon name="about" size={28} color={iconColor} />;
			case 'profile':
				if (!user) {
					return <MyIcon name="profile" size={28} color={iconColor} />;
				}
				return (
					<Image
						source={user?.photoURL ? { uri: user.photoURL } : require('../assets/images/avatarFalce.png')}
						style={{
							width: 40,
							height: 40,
							borderRadius: 14,
						}}
					/>
				);
			default:
				return null;
		}
	};

	return (
		<View
			style={{
				flexDirection: 'row',
				width: '100%',
				justifyContent: 'space-evenly',
				alignItems: 'center',
				backgroundColor: colors.bgTabBar,
				paddingBottom: Platform.OS === 'ios' ? 20 : 60,
				paddingTop: 15,
			}}
		>
			{routes.map((route, index) => {
				const isFocused = state.index === index;

				const onPress = () => {
					if (route.name === 'index') {
						router.push('/(tabs)');
					} else {
						router.push(`/(tabs)/${route.name}`);
					}
				};

				return (
					<View key={route.key} style={{ justifyContent: 'center', alignItems: 'center' }}>
						<TouchableOpacity
							onPress={onPress}
							activeOpacity={0.7}
							style={{
								width: 50,
								height: 50,
								borderRadius: 20,
								justifyContent: 'center',
								alignItems: 'center',
								backgroundColor: isFocused ? colors.grey : 'transparent',
								borderWidth: isFocused ? 1 : 0,
								borderColor: colors.grey,
							}}
						>
							{renderIcon(route.name, isFocused)}
						</TouchableOpacity>
					</View>
				);
			})}
		</View>
	);
};

export default CustomTabs;
