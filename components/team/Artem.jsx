import { Image, Linking, Pressable, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';

const SOCIALS = [
	{
		key: 'linkedin',
		url: 'https://www.linkedin.com/in/artem-yakushkin-a86722229/',
		source: require('../../assets/images/SocialIcon/linkedin.png'),
	},
	{
		key: 'instagram',
		url: 'https://www.instagram.com/_yakushkin_artem_/',
		source: require('../../assets/images/SocialIcon/instagram.png'),
	},
	{
		key: 'telegram',
		url: 'tg://resolve?domain=ArtemYakushkin',
		source: require('../../assets/images/SocialIcon/telegram.png'),
	},
];

const getPreset = (width) => {
	if (width < 768) {
		return {
			cardWidth: 327,
			cardHeight: 640,
			frameHeight: 471,
			frameMarginTop: 0,
			dotSize: 40,
			dotBottom: 35,
			dotRight: -20,
			nameSize: 30,
			nameLineHeight: 25,
			nameMarginTop: 20,
			contactsMarginTop: 20,
		};
	}
};

const PHOTO_RADII = {
	borderTopLeftRadius: 200,
	borderTopRightRadius: 200,
	borderBottomLeftRadius: 200,
};

const Artem = () => {
	const { width } = useWindowDimensions();
	const { colors } = useTheme();
	const p = getPreset(width);
	const yellow = colors.yellow ?? '#eab308';

	const openLink = (url) => {
		Linking.openURL(url).catch(() => {});
	};

	return (
		<View
			style={{
				flexDirection: 'column',
				width: p.cardWidth,
				minHeight: p.cardHeight,
			}}
		>
			<View
				style={{
					position: 'relative',
					width: '100%',
					height: p.frameHeight,
					marginTop: p.frameMarginTop,
				}}
			>
				<View
					style={{
						width: '100%',
						height: '100%',
						overflow: 'hidden',
						...PHOTO_RADII,
						backgroundColor: colors.yellow,
					}}
				>
					<Image
						source={require('../../assets/images/Team/Artem.png')}
						style={{ width: '100%', height: '100%', ...PHOTO_RADII }}
						resizeMode="cover"
					/>
				</View>
				<View
					style={{
						position: 'absolute',
						width: p.dotSize,
						height: p.dotSize,
						borderRadius: p.dotSize / 2,
						bottom: p.dotBottom,
						right: p.dotRight,
						backgroundColor: yellow,
					}}
				/>
			</View>

			<Typo
				size={p.nameSize}
				weight="Bold"
				color={colors.blackChange}
				style={{
					textAlign: 'center',
					lineHeight: p.nameLineHeight,
					marginTop: p.nameMarginTop,
				}}
			>
				Artem Yakushkin
			</Typo>

			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center', lineHeight: 22.4, marginTop: 10 }}>
				Site Developer. Builds the website and makes it work. Plans, codes, and improves the platform.
			</Typo>

			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 10,
					marginTop: p.contactsMarginTop,
				}}
			>
				<Typo size={20} color={colors.grey}>
					Contacts:
				</Typo>

				{SOCIALS.map((item) => (
					<Pressable key={item.key} onPress={() => openLink(item.url)} hitSlop={6}>
						<Image source={item.source} resizeMode="contain" />
					</Pressable>
				))}
			</View>
		</View>
	);
};

export default Artem;
