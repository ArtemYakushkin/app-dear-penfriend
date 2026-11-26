import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import ButtonBack from '../components/ButtonBack';
import CustomInput from '../components/CustomInput';
import Header from '../components/Header';
import { MyIcon } from '../components/Icons';
import Loader from '../components/Loader';
import ScreenWrapper from '../components/ScreenWrapper';
import Typo from '../components/Typo';
import { useTheme } from '../context/ThemeContext';
import { useLoginStore } from '../store/useLoginStore';

const Login = () => {
	const store = useLoginStore();
	const loadRemembered = useLoginStore((s) => s.loadRemembered);
	const { colors } = useTheme();
	const router = useRouter();

	useEffect(() => {
		loadRemembered();
	}, [loadRemembered]);

	const handleLoginSubmit = async () => {
		await store.submitLogin(() => {
			router.replace('/(tabs)');
		});
	};

	return (
		<ScreenWrapper>
			<View style={{ flex: 1 }}>
				{store.loading ? (
					<Loader />
				) : store.view === 'login' ? (
					<>
						<Header title="Sign in" leftIcon={<ButtonBack />} />

						<ScrollView
							contentContainerStyle={{ paddingHorizontal: 10, marginTop: 20 }}
							showsVerticalScrollIndicator={false}
						>
							<View style={{ gap: 20, marginBottom: 30 }}>
								<CustomInput
									placeholder="Email"
									value={store.email}
									onChangeText={(text) => store.setField('email', text)}
									errorMessage={store.errorMessage.email}
									keyboardType="email-address"
								/>
								<CustomInput
									placeholder="Password"
									value={store.password}
									onChangeText={(text) => store.setField('password', text)}
									secureTextEntry={true}
									errorMessage={store.errorMessage.password}
								/>
							</View>

							<View style={{ gap: 20, marginBottom: 30 }}>
								<TouchableOpacity
									onPress={() => store.setField('rememberMe', !store.rememberMe)}
									style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}
									activeOpacity={0.7}
								>
									<View
										style={{
											width: 30,
											height: 30,
											borderRadius: 6,
											borderWidth: 2,
											justifyContent: 'center',
											alignItems: 'center',
											backgroundColor: store.rememberMe ? colors.accent : 'transparent',
											borderColor: colors.accent,
										}}
									>
										{store.rememberMe && <MyIcon name="check" size={26} color={colors.white} />}
									</View>
									<Typo size={18} color={colors.blackChange}>
										Remember me
									</Typo>
								</TouchableOpacity>
								<TouchableOpacity onPress={() => store.setView('reset')}>
									<Typo size={18} color={colors.grey} weight="SemiBold">
										Forgot your password?
									</Typo>
								</TouchableOpacity>
							</View>

							{store.successMessage ? (
								<Typo size={14} color={colors.green} style={{ marginBottom: 30, textAlign: 'center' }}>
									{store.successMessage}
								</Typo>
							) : null}

							{store.error ? (
								<Typo size={14} color={colors.red} style={{ marginBottom: 30, textAlign: 'center' }}>
									{store.error}
								</Typo>
							) : null}

							<Button onPress={handleLoginSubmit} style={{ marginBottom: 30 }}>
								<Typo size={25} weight="SemiBold" color={colors.white}>
									Sign in
								</Typo>
							</Button>

							<View style={{ flexDirection: 'row', justifyContent: 'center' }}>
								<Typo size={18} color={colors.grey}>
									Don't have an account?
								</Typo>
								<Typo
									size={18}
									color={colors.accent}
									weight="Bold"
									onPress={() => router.replace('/register')}
									style={{ marginLeft: 6 }}
								>
									Register
								</Typo>
							</View>
						</ScrollView>
					</>
				) : store.view === 'reset' ? (
					<>
						<Header title="Reset password" leftIcon={<ButtonBack />} />

						<ScrollView
							contentContainerStyle={{ paddingHorizontal: 10, marginTop: 20 }}
							showsVerticalScrollIndicator={false}
						>
							<View style={{ gap: 20, marginBottom: 30 }}>
								<CustomInput
									placeholder="Enter your email"
									value={store.email}
									onChangeText={(text) => store.setField('email', text)}
									errorMessage={store.errorMessage.email}
									keyboardType="email-address"
								/>
							</View>

							{store.error ? (
								<Typo size={14} color={colors.red} style={{ marginBottom: 30, textAlign: 'center' }}>
									{store.error}
								</Typo>
							) : null}

							<Button onPress={() => store.resetPassword()}>
								<Typo size={25} weight="SemiBold" color={colors.white}>
									Send reset email
								</Typo>
							</Button>
						</ScrollView>
					</>
				) : (
					<>
						<Header title="Recovery instructions" leftIcon={<ButtonBack />} />

						<ScrollView
							contentContainerStyle={{ paddingHorizontal: 10, marginTop: 20 }}
							showsVerticalScrollIndicator={false}
						>
							<View style={{ gap: 20, marginBottom: 30 }}>
								<Typo size={16} color={colors.blackChange}>
									1. A link to reset your password has been sent to your email.
								</Typo>
								<Typo size={16} color={colors.blackChange}>
									2. Follow this link and enter a new password.
								</Typo>
								<Typo size={16} color={colors.blackChange}>
									3. Reopen the window to log into your account.
								</Typo>
								<Typo size={16} color={colors.blackChange}>
									4. Voila. You are back with us.
								</Typo>
								<Typo size={16} color={colors.blackChange}>
									5. If you can't find the email, check your spam folder.
								</Typo>
							</View>

							<Button onPress={() => store.setView('login')}>
								<Typo size={25} weight="SemiBold" color={colors.white}>
									Back to login
								</Typo>
							</Button>
						</ScrollView>
					</>
				)}
			</View>
		</ScreenWrapper>
	);
};

export default Login;
