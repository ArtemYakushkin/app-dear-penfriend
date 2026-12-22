import React from 'react';
import { Image, Linking, Pressable, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import Typo from '../Typo';

const SOCIALS = [
	{
		key: 'linkedin',
		url: 'https://www.linkedin.com/in/anna-yakushkina-3011202a9',
		source: require('../../assets/images/SocialIcon/linkedin.png'),
	},
	{
		key: 'instagram',
		url: 'https://www.instagram.com/start_english_today?igsh=MTdxdGJsZnQ1YWNxbQ==',
		source: require('../../assets/images/SocialIcon/instagram.png'),
	},
	{
		key: 'telegram',
		url: 'tg://resolve?domain=AnnaYakushkina',
		source: require('../../assets/images/SocialIcon/telegram.png'),
	},
];

const getPreset = (width) => {
	if (width < 768) {
		return {
			cardWidth: 327,
			cardHeight: 662,
			archHeight: 411,
			archMarginTop: 81,
			photoHeight: 465,
			dotSize: 51,
			dotTop: -81,
			nameSize: 30,
			nameLineHeight: 25,
			nameMarginTop: 20,
			contactsMarginTop: 20,
		};
	}
};

const Anna = () => {
	const { width } = useWindowDimensions();
	const { colors } = useTheme();
	const p = getPreset(width);
	const green = colors.green ?? '#22c55e';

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
					backgroundColor: green,
				}}
			>
				<View
					style={{
						position: 'absolute',
						right: 0,
						width: p.dotSize,
						height: p.dotSize,
						borderRadius: p.dotSize / 2,
						top: p.dotTop,
						backgroundColor: green,
					}}
				/>

				<Image
					source={require('../../assets/images/Team/Anna.png')}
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
				Anna Yakushkina
			</Typo>

			<Typo size={20} color={colors.blackChange} style={{ textAlign: 'center', lineHeight: 22.4, marginTop: 10 }}>
				Project Author. English teacher and methodologist. Creates posts and ideas for students on this website.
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

export default Anna;
