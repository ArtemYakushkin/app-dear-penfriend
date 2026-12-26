import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView } from 'react-native';
import Loader from '../../components/Loader';
import ProfileCard from '../../components/ProfileCard';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useTheme } from '../../context/ThemeContext';
import { useAuthStore } from '../../store/useAuthStore';

const Profile = () => {
	const { user, loading } = useAuthStore();
	const router = useRouter();
	const { colors } = useTheme();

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
		<ScreenWrapper paddingHorizontal={0}>
			<ScrollView showsVerticalScrollIndicator={false}>
				<ProfileCard />
			</ScrollView>
		</ScreenWrapper>
	);
};

export default Profile;
