import React, { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthStore } from '../store/useAuthStore';
import { submitComment } from '../utils/commentsUtils';
import AuthRequiredModal from './AuthRequiredModal';
import { MyIcon } from './Icons';
import Typo from './Typo';

const CommentForm = ({ postId }) => {
	const { colors } = useTheme();
	const user = useAuthStore((s) => s.user);

	const [text, setText] = useState('');
	const [error, setError] = useState('');
	const [isModalVisible, setIsModalVisible] = useState(false);

	return (
		<View style={{ marginBottom: 30 }}>
			{user ? (
				<>
					<View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 6 }}>
						<TextInput
							placeholder="Add your comment here"
							placeholderTextColor={colors.grey}
							value={text}
							onChangeText={setText}
							style={{
								flex: 1,
								height: 50,
								borderRadius: 20,
								borderWidth: 1,
								borderColor: colors.accent,
								justifyContent: 'center',
								flexDirection: 'row',
								paddingHorizontal: 16,
								backgroundColor: colors.bgInput,
								color: colors.blackChange,
								fontSize: 16,
								fontWeight: '400',
							}}
						/>
						<TouchableOpacity
							onPress={() =>
								submitComment({ text, user, postId, setError, onSuccess: () => setText('') })
							}
						>
							<MyIcon name="send" color={colors.accent} size={30} />
						</TouchableOpacity>
					</View>
					{error && (
						<Typo size={12} color={colors.red} style={{ paddingLeft: 10 }}>
							{error}
						</Typo>
					)}
				</>
			) : (
				<TouchableOpacity
					activeOpacity={0.7}
					onPress={() => setIsModalVisible(true)}
					style={{ justifyContent: 'center', alignItems: 'center' }}
				>
					<Typo size={22} weight="Bold" color={colors.accent}>
						Log in to comment
					</Typo>
					<View style={{ width: 154, height: 1, backgroundColor: colors.accent }} />
				</TouchableOpacity>
			)}

			<AuthRequiredModal visible={isModalVisible} onClose={() => setIsModalVisible(false)} />
		</View>
	);
};

export default CommentForm;
