import { ScrollView } from 'react-native';
import AboutProjectVideo from '../../components/AboutProjectVideo';
import AboutSlider from '../../components/AboutSlider';
import Footer from '../../components/Footer';
import HowItWorks from '../../components/HowItWorks';
import LetterSection from '../../components/LetterSection';
import ScreenWrapper from '../../components/ScreenWrapper';
import ShareBlock from '../../components/ShareBlock';
import Team from '../../components/team/Team';

const About = () => {
	return (
		<ScreenWrapper paddingHorizontal={0}>
			<ScrollView showsVerticalScrollIndicator={false}>
				<AboutSlider />
				<HowItWorks />
				<AboutProjectVideo />
				<Team />
				<LetterSection />
				<ShareBlock />
				<Footer />
			</ScrollView>
		</ScreenWrapper>
	);
};

export default About;
