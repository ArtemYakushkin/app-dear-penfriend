import React from 'react';
import { Image, Linking, Pressable, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';

const SOCIALS = [
	{
		key: 'linkedin',
		url: 'https://linkedin.com/in/anastasiia-horbatenko-designer/',
		source: require('../../assets/images/SocialIcon/linkedin.png'),
	},
	{
		key: 'telegram',
		url: 'tg://resolve?domain=StasiaGor',
		source: require('../../assets/images/SocialIcon/telegram.png'),
	},
	{
		key: 'whatsapp',
		url: 'https://wa.me/+380663611504',
		source: require('../../assets/images/SocialIcon/whatsapp.png'),
	},
];

const getPreset = (width) => {
	if (width < 768) {
		return {
			cardWidth: 327,
			cardHeight: 644,
			archHeight: 413,
			archMarginTop: 70,
			photoHeight: 482,
			dotSize: 51,
			dotPosition: { top: 365, left: 0 },
			nameSize: 30,
			nameLineHeight: 25,
			nameMarginTop: 20,
			contactsMarginTop: 20,
		};
	}
};

const Nastya = () => {
	const { width } = useWindowDimensions();
	const { colors } = useTheme();
	const p = getPreset(width);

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
					borderBottomLeftRadius: 200,
					borderBottomRightRadius: 200,
					height: p.archHeight,
					marginTop: p.archMarginTop,
					backgroundColor: colors.blue,
				}}
			>
				<View
					style={{
						position: 'absolute',
						width: p.dotSize,
						height: p.dotSize,
						borderRadius: p.dotSize / 2,
						backgroundColor: colors.blue,
						...p.dotPosition,
					}}
				/>
				<Image
					source={require('../../assets/images/Team/Nastya.png')}
					style={{
						position: 'absolute',
						bottom: 0,
						left: 0,
						width: '100%',
						borderBottomLeftRadius: 200,
						borderBottomRightRadius: 200,
						height: p.photoHeight,
					}}
					resizeMode="cover"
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
				Anastasia Horbatenko
			</Typo>

			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center', lineHeight: 22.4, marginTop: 10 }}>
				UI/UX Designer. Creates the look and feel of the site. Thinks about what users need and designs every
				detail.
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

export default Nastya;
