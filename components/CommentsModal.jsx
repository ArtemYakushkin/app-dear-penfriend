import React from 'react';
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';
import { colors } from '../constants/theme';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import ModalWrapper from './ModalWrapper';

const CommentsModal = ({ visible, onClose, postId, comments = [] }) => {
	return (
		<Modal
			visible={visible}
			transparent={true}
			animationType="slide"
			statusBarTranslucent={true}
			onRequestClose={onClose}
		>
			<ModalWrapper onClose={onClose}>
				<KeyboardAvoidingView
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 60}
					style={{ flex: 1 }}
				>
					<ScrollView
						style={{ flex: 1 }}
						keyboardShouldPersistTaps="handled"
						showsVerticalScrollIndicator={false}
					>
						<CommentList postId={postId} />
					</ScrollView>

					{/* Форма ввода всегда внизу */}
					<View
						style={{
							paddingBottom: Platform.OS === 'ios' ? 16 : 35,
							paddingTop: 12,
							paddingHorizontal: 10,
							backgroundColor: colors.bgFormOptions,
						}}
					>
						<CommentForm postId={postId} />
					</View>
				</KeyboardAvoidingView>
			</ModalWrapper>
		</Modal>
	);
};

export default CommentsModal;
