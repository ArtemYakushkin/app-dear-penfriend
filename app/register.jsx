import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import ButtonBack from '../components/ButtonBack';
import CustomInput from '../components/CustomInput';
import CustomInputCountry from '../components/CustomInputCountry';
import CustomInputProf from '../components/CustomInputProf';
import Header from '../components/Header';
import { MyIcon } from '../components/Icons';
import Loader from '../components/Loader';
import ScreenWrapper from '../components/ScreenWrapper';
import Typo from '../components/Typo';
import { useTheme } from '../context/ThemeContext';
import { useRegisterStore } from '../store/useRegisterStore';

const Register = () => {
	const store = useRegisterStore();
	const router = useRouter();
	const { colors } = useTheme();

	// Автоматический редирект после успешной регистрации (через 1.5 секунды или сразу)
	useEffect(() => {
		if (store.successMessage) {
			const timer = setTimeout(() => {
				store.reset();
				router.replace('/(tabs)');
			}, 1000);

			return () => clearTimeout(timer);
		}
	}, [store.successMessage]);

	// Функция выбора аватарки через Expo ImagePicker
	const handlePickImage = async () => {
		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsEditing: true,
			aspect: [1, 1],
			quality: 0.8,
		});

		if (!result.canceled && result.assets && result.assets.length > 0) {
			const asset = result.assets[0];

			if (asset.uri) {
				store.setAvatar(asset.uri, asset.uri);
			}
		}
	};

	return (
		<ScreenWrapper>
			{store.loading ? (
				<Loader />
			) : (
				<View style={{ flex: 1 }}>
					<Header title="Register" leftIcon={<ButtonBack />} />

					<ScrollView
						contentContainerStyle={{ paddingHorizontal: 10, marginTop: 20, paddingBottom: 80 }}
						showsVerticalScrollIndicator={false}
					>
						<View style={{ gap: 20, marginBottom: 30 }}>
							<CustomInput
								placeholder="Nickname"
								value={store.nickname}
								onChangeText={(text) => store.setField('nickname', text)}
								errorMessage={store.errorMessage.nickname}
								keyboardType="default"
							/>
							<CustomInputCountry
								placeholder="Country"
								value={store.country}
								countriesList={store.countries}
								setCountry={(v) => store.setField('country', v)}
								errorMessage={store.errorMessage.country}
							/>
							<CustomInputProf
								placeholder="Your status"
								selectedProfession={store.selectedProfession}
								professions={store.professions}
								onSelect={(profession) => store.selectProfession(profession)}
								errorMessage={store.errorMessage.profession}
							/>
							<CustomInput
								placeholder="Email"
								value={store.email}
								onChangeText={(text) => store.setField('email', text)}
								errorMessage={store.errorMessage.email}
								keyboardType="email-address"
							/>
							<CustomInput
								placeholder="Password (min. 6 characters)"
								value={store.password}
								onChangeText={(text) => store.setField('password', text)}
								secureTextEntry={true}
								errorMessage={store.errorMessage.password}
							/>
							<CustomInput
								placeholder="Confirm password"
								value={store.confirmPassword}
								onChangeText={(text) => store.setField('confirmPassword', text)}
								secureTextEntry={true}
								errorMessage={store.errorMessage.confirmPassword}
							/>
						</View>

						<View
							style={{
								marginBottom: 30,
							}}
						>
							<TouchableOpacity
								activeOpacity={0.8}
								onPress={handlePickImage}
								style={{
									position: 'relative',
									width: 180,
									height: 180,
									borderRadius: 10,
									backgroundColor: '#eff2f9b7',
									justifyContent: 'center',
									alignItems: 'center',
									overflow: 'hidden',
									marginBottom: 6,
								}}
							>
								{store.imagePreview ? (
									<Image
										source={{ uri: store.imagePreview }}
										style={{ width: '100%', height: '100%' }}
									/>
								) : (
									<View style={{ alignItems: 'center', justifyContent: 'center', gap: 4 }}>
										<MyIcon name="camera" size={52} color={colors.accent} />
										<Typo size={20} weight="SemiBold" color={colors.accent}>
											Add photo
										</Typo>
									</View>
								)}
							</TouchableOpacity>
							<Typo size={20} color={colors.blackChange}>
								Your avatar
							</Typo>
							<Typo size={16} color={colors.grey}>
								*optional
							</Typo>
						</View>

						{store.successMessage ? (
							<Typo size={14} color={colors.green} style={{ marginBottom: 30, textAlign: 'center' }}>
								{store.successMessage}
							</Typo>
						) : null}

						{store.error.general ? (
							<Typo size={14} color={colors.red} style={{ marginBottom: 30, textAlign: 'center' }}>
								{store.error.general}
							</Typo>
						) : null}

						<Button onPress={() => store.submit()} style={{ marginBottom: 30 }}>
							<Typo size={25} weight="SemiBold" color={colors.white}>
								Register
							</Typo>
						</Button>

						<View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 30 }}>
							<Typo size={18} color={colors.grey}>
								Already have an account?
							</Typo>
							<Typo
								size={18}
								color={colors.accent}
								weight="Bold"
								onPress={() => router.replace('/login')}
								style={{ marginLeft: 6 }}
							>
								Sign in
							</Typo>
						</View>

						<Typo size={18} color={colors.grey} style={{ textAlign: 'center' }}>
							By clicking register, I agree to
						</Typo>
						<Typo
							size={18}
							color={colors.grey}
							weight="Bold"
							style={{ textAlign: 'center' }}
							onPress={() => router.replace('/privacy')}
						>
							Privacy Policy
						</Typo>
					</ScrollView>
				</View>
			)}
		</ScreenWrapper>
	);
};

export default Register;
