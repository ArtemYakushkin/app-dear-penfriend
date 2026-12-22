import React from 'react';
import { Image, Linking, Pressable, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { showWarningToast } from '../utils/showToasts';
import { MyIcon } from './Icons';
import Typo from './Typo';

const PROJECT_ITEMS = [
	{
		key: 'anna',
		name: 'Anna Yakushkina',
		url: 'https://a-teacher.netlify.app/',
		description: 'Project author',
	},
	{
		key: 'artem',
		name: 'Artem Yakushkin',
		url: 'https://artem-yakushkin.netlify.app',
		description: 'Site developer',
	},
	{
		key: 'nastya',
		name: 'Anastasia Horbatenko',
		url: 'https://anastasiiahorbatenko.weblium.site/',
		description: 'Website designer',
	},
];

const Footer = () => {
	const { colors } = useTheme();

	const openShareUrl = async (url) => {
		try {
			await Linking.openURL(url);
		} catch {
			showWarningToast('Unable to open link', 'Please try again later.');
		}
	};

	return (
		<View>
			<View style={{ backgroundColor: colors.blue, paddingVertical: 40, paddingHorizontal: 14 }}>
				<View style={{ alignItems: 'center' }}>
					<Image source={require('../assets/images/LogoDP-white.png')} />
				</View>
			</View>

			<View
				style={{
					paddingVertical: 40,
					paddingHorizontal: 14,
					borderBottomColor: colors.blackChange,
					borderBottomWidth: 1,
				}}
			>
				<Typo
					size={26}
					weight="Bold"
					color={colors.blackChange}
					style={{ textAlign: 'center', marginBottom: 18 }}
				>
					The project was made by:
				</Typo>
				{PROJECT_ITEMS.map((item) => (
					<View
						key={item.key}
						style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}
					>
						<MyIcon name="dot" size={30} color={colors.blackChange} />
						<Typo size={20} color={colors.blackChange}>
							{item.description}
						</Typo>
						<Pressable onPress={() => openShareUrl(item.url)} hitSlop={6}>
							<Typo size={20} color={colors.blackChange}>
								{item.name}
							</Typo>
							<View style={{ width: '100%', height: 1, backgroundColor: colors.blackChange }} />
						</Pressable>
					</View>
				))}
			</View>

			<View style={{ paddingVertical: 10, paddingHorizontal: 14 }}>
				<Typo size={14} color={colors.blackChange} style={{ textAlign: 'center' }}>
					Dear Penfriend © 2024. All rights reserved
				</Typo>
			</View>
		</View>
	);
};

export default Footer;
