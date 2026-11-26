import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { fetchPollVotes } from '../service/fetchPollVotes';
import { handlePollVote } from '../service/handlePollVote';
import { getPollPercentage } from '../utils/getPollPercentage';
import AuthRequiredModal from './AuthRequiredModal';
import Typo from './Typo';

const Poll = ({ pollData, postId, user }) => {
	const { colors } = useTheme();
	const [selectedAnswer, setSelectedAnswer] = useState(null);
	const [pollVotes, setPollVotes] = useState([]);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const pollKey = `poll-${postId}-${pollData.question.replace(/\s+/g, '-')}-${user?.uid || 'guest'}`;

	useEffect(() => {
		let cancelled = false;
		const answersLength = pollData?.answers?.length || 0;

		const loadPoll = async () => {
			try {
				const stored = await AsyncStorage.getItem(pollKey);
				if (!cancelled) {
					if (stored) {
						const parsed = JSON.parse(stored);
						setSelectedAnswer(parsed.selectedAnswer);
					} else {
						setSelectedAnswer(null);
					}
				}
			} catch (error) {
				console.error('Failed to read poll from AsyncStorage:', error);
			}

			if (!cancelled && postId && answersLength > 0) {
				await fetchPollVotes({
					postId,
					answersLength,
					setPollVotes: (votes) => {
						if (!cancelled) {
							setPollVotes(votes);
						}
					},
				});
			}
		};

		loadPoll();

		return () => {
			cancelled = true;
		};
	}, [postId, pollData?.answers?.length, pollKey]);

	return (
		<View style={{ padding: 20, backgroundColor: colors.bgPollQuiz, borderRadius: 12, marginBottom: 20 }}>
			<Typo size={20} weight="Bold" color={colors.blackChange} style={{ marginBottom: 20 }}>
				{pollData.question}
			</Typo>

			<View style={{ gap: 20 }}>
				{pollData.answers.map((answer, index) => {
					const isSelected = selectedAnswer === index;
					const isDisabled = selectedAnswer !== null && selectedAnswer !== undefined;

					return (
						<View style={{ alignItems: 'flex-start', gap: 8 }} key={index}>
							<TouchableOpacity
								activeOpacity={0.8}
								disabled={isDisabled}
								style={[
									{
										width: 103,
										height: 52,
										alignItems: 'center',
										justifyContent: 'center',
										borderWidth: 1,
										borderColor: colors.orange,
										borderRadius: 30,
										backgroundColor: 'transparent',
									},
									isSelected && {
										backgroundColor: colors.orange,
									},
									isDisabled &&
										!isSelected && {
											opacity: 0.5,
										},
								]}
								onPress={() =>
									handlePollVote({
										index,
										user,
										selectedAnswer,
										pollVotes,
										postId,
										pollKey,
										setSelectedAnswer,
										setPollVotes,
										setIsModalOpen,
									})
								}
							>
								<Typo size={20} weight="SemiBold" color={isSelected ? colors.white : colors.accent}>
									{answer}
								</Typo>
							</TouchableOpacity>

							<View style={{ gap: 4, width: '100%' }}>
								<View
									style={{
										width: '100%',
										backgroundColor: colors.white,
										borderRadius: 90,
										overflow: 'hidden',
										height: 8,
										position: 'relative',
									}}
								>
									<View
										style={{
											width: `${getPollPercentage(pollVotes, index)}%`,
											height: '100%',
											backgroundColor: colors.accent,
											borderRadius: 90,
											position: 'relative',
										}}
									/>
								</View>
								<Typo size={16} color={colors.blackChange}>
									{pollVotes[index]} votes ({getPollPercentage(pollVotes, index)}%)
								</Typo>
							</View>
						</View>
					);
				})}
			</View>

			<AuthRequiredModal visible={isModalOpen} onClose={() => setIsModalOpen(false)} />
		</View>
	);
};

export default Poll;
