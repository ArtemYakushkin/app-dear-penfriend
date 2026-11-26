import { useState } from 'react';
import { Modal, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { MyIcon } from './Icons';
import ModalPopupWrapper from './ModalPopupWrapper';
import Typo from './Typo';

const ToolBarMain = ({ onSearch, onSort }) => {
	const { colors } = useTheme();
	const [selectedOption, setSelectedOption] = useState('New');
	const [isOpen, setIsOpen] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');
	const options = ['New', 'Comment', 'Like'];

	const handleSortChange = (option) => {
		setSelectedOption(option);
		onSort(option);
		setIsOpen(false);
	};

	const handleSearchChange = (text) => {
		setSearchQuery(text);
		if (onSearch) {
			onSearch(text);
		}
	};

	return (
		<View
			style={{
				backgroundColor: colors.bgToolbar,
				borderRadius: 40,
				paddingVertical: 22,
				paddingHorizontal: 38,
				flexDirection: 'row',
				alignItems: 'center',
				marginBottom: 30,
			}}
		>
			<TouchableOpacity
				activeOpacity={0.8}
				onPress={() => setIsOpen(true)}
				style={{
					width: 100,
					flexDirection: 'row',
					alignItems: 'center',
					gap: 12,
				}}
			>
				<Typo size={16} color={colors.blackChange} weight="Bold">
					{selectedOption}
				</Typo>
				<MyIcon name="arrow-down" size={14} color={colors.blackChange} />
			</TouchableOpacity>

			<View
				style={{
					flex: 1,
					flexDirection: 'row',
					alignItems: 'center',
					borderBottomWidth: 0.5,
					borderBottomColor: colors.accent,
					paddingBottom: 4,
				}}
			>
				<TextInput
					style={{
						flex: 1,
						fontSize: 16,
						color: colors.blackChange,
						paddingVertical: 0,
					}}
					placeholder="Search post..."
					placeholderTextColor={colors.grey}
					value={searchQuery}
					onChangeText={handleSearchChange}
				/>
				<MyIcon name="search" size={18} color={colors.accent} />
			</View>

			<Modal
				visible={isOpen}
				transparent={true}
				animationType="fade"
				statusBarTranslucent={true}
				onRequestClose={() => setIsOpen(false)}
			>
				<ModalPopupWrapper onClose={() => setIsOpen(false)}>
					{options.map((item) => {
						const isSelected = item === selectedOption;
						return (
							<TouchableOpacity
								key={item}
								onPress={() => handleSortChange(item)}
								style={{
									paddingVertical: 12,
									paddingHorizontal: 16,
									backgroundColor: isSelected ? colors.bgHover : 'transparent',
								}}
							>
								<Typo size={20} color={colors.blackChange}>
									{item}
								</Typo>
							</TouchableOpacity>
						);
					})}
				</ModalPopupWrapper>
			</Modal>
		</View>
	);
};

export default ToolBarMain;
