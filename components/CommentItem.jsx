import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuthStore } from '../store/useAuthStore';
import { MyIcon } from './Icons';
import Typo from './Typo';

const CommentItem = ({ comment, postId }) => {
	const { colors } = useTheme();
	const router = useRouter();
	const [isEditing, setIsEditing] = useState(false);
	const [selectedComment, setSelectedComment] = useState(null);
	const [editedText, setEditedText] = useState('');
	const [isDeleting, setIsDeleting] = useState(false);
	const [activeCommentId, setActiveCommentId] = useState(null);
	const user = useAuthStore((s) => s.user);

	const toggleReplyList = (commentId) => {
		setActiveCommentId((prev) => (prev === commentId ? null : commentId));
	};

	return (
		<View style={{ position: 'relative', paddingHorizontal: 10 }}>
			<View
				style={{ position: 'absolute', left: 28, top: 45, bottom: 12, width: 2, backgroundColor: colors.grey }}
			/>

			<View style={{ flexDirection: 'row', gap: 8 }}>
				{/* Avatar */}
				<TouchableOpacity onPress={() => router.push(`/author/${comment.author.id}`)} activeOpacity={0.8}>
					{comment.author.avatar ? (
						<Image
							source={{ uri: comment.author?.avatar }}
							style={{
								width: 40,
								height: 40,
								borderRadius: 50,
								marginRight: 6,
							}}
						/>
					) : (
						<View
							style={{
								width: 40,
								height: 40,
								borderRadius: 50,
								alignItems: 'center',
								justifyContent: 'center',
								backgroundColor: colors.accent,
								marginRight: 6,
							}}
						>
							<Typo size={32} weight="Bold" color={colors.white}>
								{comment.author?.nickname ? comment.author?.nickname.charAt(0).toUpperCase() : 'U'}
							</Typo>
						</View>
					)}
				</TouchableOpacity>

				{/* Content */}
				<View style={{ flex: 1, padding: 13, backgroundColor: colors.bgInput, borderRadius: 20 }}>
					{/* Top */}
					<View
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'space-between',
							marginBottom: 12,
						}}
					>
						<View>
							<Typo size={14} weight="Bold" color={colors.blackChange}>
								{comment.author.nickname}
							</Typo>
							<Typo size={12} color={colors.grey}>
								{comment.createdAt && comment.createdAt.toDate
									? comment.createdAt.toDate().toLocaleString('ru-RU', {
											timeZone: 'Europe/Moscow',
											year: 'numeric',
											month: '2-digit',
											day: '2-digit',
											hour: '2-digit',
											minute: '2-digit',
										})
									: 'Date not available'}
							</Typo>
						</View>
						{comment.author.id === user?.uid && (
							<View style={{ flexDirection: 'row', gap: 8 }}>
								<TouchableOpacity>
									<MyIcon name="edit" color={colors.accent} size={20} />
								</TouchableOpacity>
								<TouchableOpacity>
									<MyIcon name="trash" color={colors.red} size={20} />
								</TouchableOpacity>
							</View>
						)}
					</View>
					{/* Bottom */}
					<Typo size={18} color={colors.blackChange}>
						{comment.text}
					</Typo>
				</View>

				{/* Options */}
			</View>
		</View>
	);
};

export default CommentItem;
