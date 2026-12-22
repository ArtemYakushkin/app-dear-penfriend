import React from 'react';
import { Image, ImageBackground, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useFirstPost } from '../hooks/useFirstPost';
import Button from './Button';
import Typo from './Typo';

const LetterSection = () => {
	const { colors } = useTheme();
	const { width } = useWindowDimensions();
	const frameWidth = Math.max(0, width - 28);
	const { handleFirstPostClick } = useFirstPost();

	return (
		<View
			style={{ overflow: 'hidden', backgroundColor: colors.bgWhite, paddingVertical: 60, paddingHorizontal: 14 }}
		>
			<Image
				source={require('../assets/images/vectors/vector-letter-top.png')}
				style={{ position: 'absolute', top: -60, left: 0, right: 0 }}
			/>
			<Image
				source={require('../assets/images/vectors/vector-letter-bottom.png')}
				style={{ position: 'absolute', bottom: -80, left: 0, right: 0 }}
			/>

			<View
				style={{
					position: 'relative',
					flexDirection: 'row',
					gap: 8,
					alignItems: 'center',
					marginTop: 100,
					marginBottom: 20,
				}}
			>
				<Image
					source={require('../assets/images/letter/brackets.png')}
					style={{
						position: 'absolute',
						top: -100,
						left: 0,
						right: 0,
						width: 150,
						height: 134,
					}}
				/>
				<Image
					source={require('../assets/images/letter/anna-avatar.png')}
					style={{ width: 52, height: 52, borderRadius: 100 }}
				/>
				<View>
					<Typo size={20} weight="Bold" color={colors.blackChange}>
						Anna Yakushkina
					</Typo>
					<Typo size={16} color={colors.grey}>
						PROJECT AUTHOR
					</Typo>
				</View>
			</View>

			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ marginBottom: 36 }}>
				Here you can begin your journey of friendship, support, and English fun. You can show your talents and
				enjoy learning together.
			</Typo>
			<Typo size={26} weight="Bold" color={colors.blackChange} style={{ marginBottom: 36 }}>
				And I will be your first penfriend!
			</Typo>

			<ImageBackground
				source={require('../assets/images/letter/frame.png')}
				resizeMode="stretch"
				style={{
					position: 'relative',
					width: frameWidth,
					minHeight: 258,
					paddingTop: 35,
					paddingHorizontal: 30,
				}}
				imageStyle={{
					width: frameWidth,
					height: '100%',
				}}
			>
				<View style={{ width: '100%', flexShrink: 1 }}>
					<Typo size={26} weight="Bold" color={colors.blackChange}>
						"Dear penfriend,
					</Typo>
					<Typo size={26} weight="Bold" color={colors.blackChange}>
						Hi. My name is Anna.
					</Typo>
					<Typo size={26} weight="Bold" color={colors.blackChange} style={{ marginBottom: 10 }}>
						What is your name?"
					</Typo>
					<View style={{ maxWidth: 160 }}>
						<Typo size={14} color={colors.grey}>
							Your message will be shown as a comment. Everyone on the site will see it — and may answer
							it.
						</Typo>
					</View>
				</View>

				<Image
					source={require('../assets/images/letter/letter.png')}
					style={{ position: 'absolute', bottom: 20, right: 20, transform: [{ scale: 1.3 }] }}
				/>
			</ImageBackground>

			<Button onPress={handleFirstPostClick} style={{ width: 247, paddingVertical: 14, paddingHorizontal: 36 }}>
				<Typo size={24} weight="SemiBold" color={colors.white}>
					Reply to the author
				</Typo>
			</Button>
		</View>
	);
};

export default LetterSection;
