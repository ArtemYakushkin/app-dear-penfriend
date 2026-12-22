import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { deleteReplyById, updateReplyText } from '../service/repliesService';
import { useAuthStore } from '../store/useAuthStore';
import DeleteModal from './DeleteModal';
import EditModal from './EditModal';
import { MyIcon } from './Icons';
import Typo from './Typo';

const ReplyItem = ({ reply }) => {
	const user = useAuthStore((s) => s.user);
	const { colors } = useTheme();
	const router = useRouter();
	const [isEditing, setIsEditing] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [selectedReply, setSelectedReply] = useState(null);
	const [editedText, setEditedText] = useState('');

	const handleOpenEdit = () => {
		setSelectedReply(reply);
		setEditedText(reply.text ?? '');
		setIsEditing(true);
	};

	const handleOpenDelete = () => {
		setSelectedReply(reply);
		setIsDeleting(true);
	};

	return (
		<View style={{ position: 'relative' }}>
			<View
				style={{ position: 'absolute', top: 16, left: -38, height: 2, width: 26, backgroundColor: colors.grey }}
			/>

			<View style={{ flexDirection: 'row', gap: 8 }}>
				{/* Avatar */}
				<TouchableOpacity onPress={() => router.push(`/author/${reply.author.id}`)} activeOpacity={0.8}>
					{reply.author.avatar ? (
						<Image
							source={{ uri: reply.author?.avatar }}
							style={{
								width: 32,
								height: 32,
								borderRadius: 50,
								marginRight: 6,
							}}
						/>
					) : (
						<View
							style={{
								width: 32,
								height: 32,
								borderRadius: 50,
								alignItems: 'center',
								justifyContent: 'center',
								backgroundColor: colors.accent,
								marginRight: 6,
							}}
						>
							<Typo size={32} weight="Bold" color={colors.white}>
								{reply.author?.nickname ? reply.author?.nickname.charAt(0).toUpperCase() : 'U'}
							</Typo>
						</View>
					)}
				</TouchableOpacity>

				{/* Content */}
				<View
					style={{
						flex: 1,
						padding: 13,
						backgroundColor: colors.bgInput,
						borderRadius: 20,
					}}
				>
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
								{reply.author.nickname}
							</Typo>
							<Typo size={12} color={colors.grey}>
								{reply.createdAt && reply.createdAt.toDate
									? reply.createdAt.toDate().toLocaleString('ru-RU', {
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
						{reply.author.id === user?.uid && (
							<View style={{ flexDirection: 'row', gap: 12 }}>
								<TouchableOpacity onPress={handleOpenEdit}>
									<MyIcon name="edit" color={colors.accent} size={18} />
								</TouchableOpacity>
								<TouchableOpacity onPress={handleOpenDelete}>
									<MyIcon name="trash" color={colors.red} size={18} />
								</TouchableOpacity>
							</View>
						)}
					</View>
					{/* Bottom */}
					<Typo size={18} color={colors.blackChange}>
						{reply.text}
					</Typo>
				</View>
			</View>

			<EditModal
				visible={isEditing}
				text={editedText}
				onTextChange={setEditedText}
				onSave={async () => {
					if (!selectedReply) return;
					await updateReplyText({
						replyId: selectedReply.id,
						text: editedText,
					});
					setIsEditing(false);
					setSelectedReply(null);
				}}
				onCancel={() => {
					setIsEditing(false);
					setSelectedReply(null);
				}}
			/>

			<DeleteModal
				visible={isDeleting}
				onConfirm={async () => {
					if (!selectedReply) return;
					await deleteReplyById({
						replyId: selectedReply.id,
						commentId: reply.commentId,
					});

					setIsDeleting(false);
					setSelectedReply(null);
				}}
				onCancel={() => {
					setIsDeleting(false);
					setSelectedReply(null);
				}}
			/>
		</View>
	);
};

export default ReplyItem;
