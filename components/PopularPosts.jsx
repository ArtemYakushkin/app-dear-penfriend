import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { usePopularPosts } from '../hooks/usePopularPosts';
import InfoBoard from './InfoBoard';
import Loader from './Loader';
import PopularSlider from './PopularSlider';
import Typo from './Typo';

const PopularPosts = () => {
	const { colors } = useTheme();
	const { posts, authors, loading, error } = usePopularPosts();
	const router = useRouter();

	return (
		<View style={{ paddingBottom: 70, paddingTop: 30, paddingHorizontal: 10, backgroundColor: colors.bgMode }}>
			<Typo size={40} weight="Bold" color={colors.blackChange} style={{ textAlign: 'center', marginBottom: 30 }}>
				Topics you may like
			</Typo>

			{loading && <Loader />}

			{error && (
				<InfoBoard
					message="Popular posts not found."
					color={colors.red}
					style={{
						borderLeftWidth: 7,
						borderLeftColor: colors.red,
					}}
				/>
			)}

			{!loading && !error && (
				<PopularSlider
					posts={posts}
					authors={authors}
					onPostClick={(id) => {
						router.push(`/post/${id}`);
					}}
				/>
			)}
		</View>
	);
};

export default PopularPosts;
