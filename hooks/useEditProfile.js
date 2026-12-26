import * as ImagePicker from 'expo-image-picker';
import { useEffect, useRef, useState } from 'react';
import { updateUserProfile } from '../service/editProfileService';
import { validateProfile } from '../utils/editProfileValidation';
import { showErrorToast, showSuccessToast } from '../utils/showToasts';

const pickImage = async (aspect) => {
	const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
	if (!perm.granted) {
		showErrorToast('Allow gallery access to choose an image.');
		return null;
	}

	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ['images'],
		allowsEditing: true,
		aspect,
		quality: 0.85,
	});

	if (result.canceled || !result.assets?.length) return null;
	return result.assets[0];
};

export const useEditProfile = ({ isOpen, user, initialData, onClose, setProfileState }) => {
	const EMPTY_ERRORS = {
		nickname: '',
		country: '',
		profession: '',
		facebook: '',
		instagram: '',
		telegram: '',
	};

	const [form, setForm] = useState({
		nickname: '',
		country: '',
		profession: '',
		avatar: '',
		cover: '',
		facebook: '',
		instagram: '',
		telegram: '',
	});

	const [errors, setErrors] = useState(EMPTY_ERRORS);
	const [newAvatar, setNewAvatar] = useState(null);
	const [newCover, setNewCover] = useState(null);

	const [showDropdown, setShowDropdown] = useState(false);
	const dropdownHeaderRef = useRef(null);

	useEffect(() => {
		if (!isOpen || !initialData) return;

		setNewAvatar(null);
		setNewCover(null);
		setErrors(EMPTY_ERRORS);
		setForm({
			nickname: initialData.nickname ?? '',
			country: initialData.country ?? '',
			profession: initialData.profession ?? '',
			avatar: initialData.avatar || '',
			cover: initialData.cover || '',
			facebook: initialData.facebookLink ?? initialData.facebook ?? '',
			instagram: initialData.instagramLink ?? initialData.instagram ?? '',
			telegram: initialData.telegramLink ?? initialData.telegram ?? '',
		});
	}, [
		isOpen,
		initialData?.avatar,
		initialData?.country,
		initialData?.cover,
		initialData?.facebook,
		initialData?.facebookLink,
		initialData?.instagram,
		initialData?.instagramLink,
		initialData?.nickname,
		initialData?.profession,
		initialData?.telegram,
		initialData?.telegramLink,
	]);

	const onChange = (field) => (value) => {
		setForm((p) => ({ ...p, [field]: value }));
	};

	const onTelegramChange = (text) => {
		let value = (text || '').trim();
		if (value.startsWith('@')) value = `https://t.me/${value.slice(1)}`;
		setForm((p) => ({ ...p, telegram: value }));
	};

	const onAvatarChange = async () => {
		const asset = await pickImage([1, 1]);
		if (!asset) return;
		setNewAvatar(asset);
		setForm((p) => ({ ...p, avatar: asset.uri }));
	};

	const onCoverChange = async () => {
		const asset = await pickImage([16, 9]);
		if (!asset) return;
		setNewCover(asset);
		setForm((p) => ({ ...p, cover: asset.uri }));
	};

	const onProfessionChange = (profession) => {
		setForm((p) => ({ ...p, profession }));
		setShowDropdown(false);
		dropdownHeaderRef.current?.blur?.();
	};

	const onSave = async () => {
		const validationErrors = validateProfile(form);
		setErrors({ ...EMPTY_ERRORS, ...validationErrors });
		if (Object.keys(validationErrors).length) return;

		try {
			const updatedPayload = await updateUserProfile({ user, form, newAvatar, newCover });
			setProfileState?.((prev) => ({
				...prev,
				...updatedPayload,
			}));
			showSuccessToast('Profile updated successfully!');
			onClose?.();
		} catch (e) {
			console.error('[useEditProfile] onSave error:', e);
			showErrorToast('Failed to update profile.');
		}
	};

	return {
		form,
		setForm,
		errors,
		newAvatar,
		newCover,
		showDropdown,
		setShowDropdown,
		dropdownHeaderRef,
		onChange,
		onTelegramChange,
		onAvatarChange,
		onCoverChange,
		onProfessionChange,
		onSave,
	};
};
