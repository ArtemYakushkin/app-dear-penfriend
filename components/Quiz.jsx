import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import AuthRequiredModal from './AuthRequiredModal';
import ModalPopupWrapper from './ModalPopupWrapper';
import QuizFailMessage from './QuizFailMessage';
import QuizSuccessMessage from './QuizSuccessMessage';
import Typo from './Typo';

const Quiz = ({ quizData, user, postId }) => {
	const { colors } = useTheme();
	const [selectedAnswer, setSelectedAnswer] = useState(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [modalMessage, setModalMessage] = useState('');
	const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
	const [isAnswered, setIsAnswered] = useState(false);

	const normalizedQuestion = (quizData?.question || '').replace(/\s+/g, '-');
	const quizKey = `quiz-${postId}-${normalizedQuestion}-${user?.uid || 'guest'}`;

	useEffect(() => {
		let cancelled = false;

		const loadSavedAnswer = async () => {
			try {
				const stored = await AsyncStorage.getItem(quizKey);
				if (stored && !cancelled) {
					const parsed = JSON.parse(stored);
					setSelectedAnswer(parsed.selectedAnswer);
					setIsAnswered(true);
				}
			} catch (error) {
				console.error('Failed to load quiz state:', error);
			}
		};

		loadSavedAnswer();

		return () => {
			cancelled = true;
		};
	}, [quizKey]);

	const canAnswer = () => {
		if (!user) {
			setIsModalOpen(true);
			return false;
		}
		if (isAnswered) return false;
		return true;
	};

	const saveCorrectAnswer = async (index) => {
		setSelectedAnswer(index);
		setIsAnswered(true);
		try {
			await AsyncStorage.setItem(
				quizKey,
				JSON.stringify({
					selectedAnswer: index,
					correct: true,
				}),
			);
		} catch (error) {
			console.error('Failed to save quiz state:', error);
		}
	};

	const showQuizResultModal = (message) => {
		setModalMessage(message);
		setIsQuizModalOpen(true);
	};

	const handleAnswerClick = (index) => {
		if (!canAnswer()) return;

		if (index === quizData.correctAnswer) {
			saveCorrectAnswer(index);
			showQuizResultModal(<QuizSuccessMessage />);
		} else {
			showQuizResultModal(<QuizFailMessage />);
		}
	};

	return (
		<View style={{ padding: 20, backgroundColor: colors.bgPollQuiz, borderRadius: 12, marginBottom: 20 }}>
			<Typo size={20} weight="Bold" color={colors.blackChange} style={{ marginBottom: 20 }}>
				{quizData.question}
			</Typo>

			<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 11 }}>
				{quizData.answers.map((answer, index) => {
					const isSelected = isAnswered && index === selectedAnswer;
					const isDisabledState = isAnswered && index !== selectedAnswer;
					return (
						<TouchableOpacity
							key={index}
							style={[
								{
									paddingVertical: 14,
									paddingHorizontal: 36,
									borderWidth: 1,
									borderColor: colors.orange,
									borderRadius: 30,
									backgroundColor: 'transparent',
								},
								isSelected && { backgroundColor: colors.orange },
								isDisabledState && {
									opacity: 0.45,
									borderColor: colors.grey,
								},
							]}
							onPress={() => handleAnswerClick(index)}
						>
							<Typo size={20} weight="SemiBold" color={isSelected ? colors.white : colors.accent}>
								{answer}
							</Typo>
						</TouchableOpacity>
					);
				})}
			</View>

			<Modal
				visible={isQuizModalOpen}
				transparent={true}
				animationType="fade"
				statusBarTranslucent={true}
				onRequestClose={() => setIsQuizModalOpen(false)}
			>
				<ModalPopupWrapper onClose={() => setIsQuizModalOpen(false)}>{modalMessage}</ModalPopupWrapper>
			</Modal>

			<AuthRequiredModal visible={isModalOpen} onClose={() => setIsModalOpen(false)} />
		</View>
	);
};

export default Quiz;
