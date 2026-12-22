import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { showWarningToast } from '../utils/showToasts';
import { MyIcon } from './Icons';
import Typo from './Typo';

const APP_URL = 'https://dear-penfriend-5d0fd.firebaseapp.com/';
const HASHTAG = '#dear_penfriend';

const SHARE_ITEMS = [
	{
		key: 'linkedin',
		icon: 'linkedin',
		url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(APP_URL)}`,
	},
	{
		key: 'facebook',
		icon: 'facebook',
		url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(APP_URL)}`,
	},
	{
		key: 'telegram',
		icon: 'telegram',
		url: `https://t.me/share/url?url=${encodeURIComponent(APP_URL)}`,
	},
];

const ShareBlock = () => {
	const { colors } = useTheme();
	const [copied, setCopied] = useState(false);

	const openShareUrl = async (url) => {
		try {
			await Linking.openURL(url);
		} catch {
			showWarningToast('Unable to open link', 'Please try using the system share menu.');
		}
	};

	const handleCopyHashtag = async () => {
		try {
			await Clipboard.setStringAsync(HASHTAG);
			setCopied(true);
			setTimeout(() => setCopied(false), 1800);
		} catch {
			showWarningToast('Hashtag', HASHTAG);
		}
	};

	return (
		<View style={{ paddingVertical: 60, paddingHorizontal: 14 }}>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center' }}>
				Do you know someone who
			</Typo>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center' }}>
				wants to chat with us
			</Typo>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center' }}>
				on Dear Penfriend?
			</Typo>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 46 }}>
				Share it with them!
			</Typo>

			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 20,
					marginBottom: 46,
				}}
			>
				{SHARE_ITEMS.map((item) => (
					<Pressable key={item.key} onPress={() => openShareUrl(item.url)} hitSlop={6}>
						<MyIcon name={item.icon} size={40} color={colors.blackChange} />
					</Pressable>
				))}
			</View>

			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center' }}>
				You can use hashtag
			</Typo>
			<Typo
				size={26}
				weight="Bold"
				color={colors.accent}
				style={{ textAlign: 'center' }}
				onPress={handleCopyHashtag}
			>
				{copied ? 'Copied!' : HASHTAG}
			</Typo>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center' }}>
				to share it on social media
			</Typo>
		</View>
	);
};

export default ShareBlock;
