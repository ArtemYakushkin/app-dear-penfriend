import { useEffect } from 'react';
import { ScrollView } from 'react-native';
import PostsList from '../../components/PostsList';
import ScreenWrapper from '../../components/ScreenWrapper';
import ToolBarMain from '../../components/ToolBarMain';
import { usePostsStore } from '../../store/usePostsStore';

const Home = () => {
	const { init, filteredPosts, isLoading, viewMode, visibleCount, seeMore, search, sort, toggleViewMode } =
		usePostsStore();

	useEffect(() => {
		init();
	}, [init]);

	const currentPosts = filteredPosts.slice(0, visibleCount);

	return (
		<ScreenWrapper>
			<ScrollView showsVerticalScrollIndicator={false}>
				<ToolBarMain onSearch={search} onSort={sort} />

				<PostsList
					posts={currentPosts}
					isLoading={isLoading}
					viewMode={viewMode}
					onSeeMore={seeMore}
					showSeeMore={visibleCount < filteredPosts.length}
				/>
			</ScrollView>
		</ScreenWrapper>
	);
};

export default Home;
