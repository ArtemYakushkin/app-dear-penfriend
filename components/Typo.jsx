import { Text } from 'react-native';

const Typo = ({ size = 16, weight = 'Regular', color = '#000000', style = {}, ...props }) => {
	// Выбираем стиль в зависимости от переданного параметра
	const getFontFamily = () => {
		switch (weight) {
			case 'Bold':
				return 'Nunito700';
			case 'SemiBold':
				return 'Nunito600';
			default:
				return 'Nunito400';
		}
	};

	return <Text {...props} style={[{ fontSize: size, fontFamily: getFontFamily(), color: color }, style]} />;
};

export default Typo;
