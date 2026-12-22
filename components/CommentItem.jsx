import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Pressable, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { deleteCommentById, toggleCommentLike, updateCommentText } from '../service/commentsService';
import { useAuthStore } from '../store/useAuthStore';
import DeleteModal from './DeleteModal';
import EditModal from './EditModal';
import { MyIcon } from './Icons';
import ReplyForm from './ReplyForm';
import ReplyList from './ReplyList';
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

	const handleOpenEdit = () => {
		setSelectedComment(comment);
		setEditedText(comment.text ?? '');
		setIsEditing(true);
	};

	const handleOpenDelete = () => {
		setSelectedComment(comment);
		setIsDeleting(true);
	};

	return (
		<View style={{ position: 'relative', paddingHorizontal: 10 }}>
			<View
				style={{ position: 'absolute', left: 28, top: 45, bottom: 12, width: 2, backgroundColor: colors.grey }}
			/>

			<View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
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
						{comment.text}
					</Typo>
				</View>
			</View>

			{/* Options */}
			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between',
					paddingLeft: 58,
					marginBottom: 10,
				}}
			>
				<TouchableOpacity onPress={() => toggleReplyList(comment.id)} style={{}}>
					<Typo size={18} weight="SemiBold" color={colors.accent}>
						{activeCommentId === comment.id ? 'Cancel reply' : 'Reply to comment'}
					</Typo>
				</TouchableOpacity>

				<Pressable
					onPress={() =>
						toggleCommentLike({
							commentId: comment.id,
							userId: user?.uid,
							likes: comment.likes,
						})
					}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						gap: 6,
						paddingVertical: 6,
						paddingHorizontal: 8,
						borderRadius: 5,
						backgroundColor: colors.bgInput,
					}}
				>
					{comment.likes.includes(user?.uid) ? (
						<MyIcon name="heart-full" size={24} color={colors.red} />
					) : (
						<MyIcon name="heart" size={24} color={colors.blackChange} />
					)}
					<Typo size={16} color={colors.blackChange}>
						{comment.likes.length}
					</Typo>
				</Pressable>
			</View>

			{activeCommentId === comment.id && (
				<View style={{ paddingLeft: 58, gap: 10, marginBottom: 10 }}>
					<ReplyForm commentId={comment.id} postId={postId} />
					<ReplyList commentId={comment.id} />
				</View>
			)}

			{/* More replies */}
			<View style={{ position: 'relative', paddingLeft: 58 }}>
				<View
					style={{
						position: 'absolute',
						top: 12,
						left: 18,
						height: 2,
						width: 32,
						backgroundColor: colors.grey,
					}}
				/>
				<TouchableOpacity onPress={() => toggleReplyList(comment.id)} style={{}}>
					{activeCommentId === comment.id ? (
						<View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
							<Typo
								size={20}
								weight="SemiBold"
								color={colors.grey}
								style={{
									width: 24,
									height: 24,
									borderRadius: 12,
									borderWidth: 1,
									borderColor: colors.grey,
									textAlign: 'center',
								}}
							>
								-
							</Typo>
							<Typo size={18} weight="SemiBold" color={colors.grey}>
								hide replies
							</Typo>
						</View>
					) : (
						<View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
							<Typo
								size={20}
								weight="SemiBold"
								color={colors.grey}
								style={{
									width: 24,
									height: 24,
									borderRadius: 12,
									borderWidth: 1,
									borderColor: colors.grey,
									textAlign: 'center',
								}}
							>
								+
							</Typo>
							<Typo size={18} weight="SemiBold" color={colors.grey}>
								more replies
							</Typo>
						</View>
					)}
				</TouchableOpacity>
			</View>

			<EditModal
				visible={isEditing}
				text={editedText}
				onTextChange={setEditedText}
				onSave={async () => {
					if (!selectedComment) return;
					await updateCommentText({
						commentId: selectedComment.id,
						text: editedText,
					});
					setIsEditing(false);
					setSelectedComment(null);
				}}
				onCancel={() => {
					setIsEditing(false);
					setSelectedComment(null);
				}}
			/>

			<DeleteModal
				visible={isDeleting}
				onConfirm={async () => {
					if (!selectedComment) return;
					await deleteCommentById({
						commentId: selectedComment.id,
						postId: postId ?? comment.postId,
					});

					setIsDeleting(false);
					setSelectedComment(null);
				}}
				onCancel={() => {
					setIsDeleting(false);
					setSelectedComment(null);
				}}
			/>
		</View>
	);
};

export default CommentItem;
