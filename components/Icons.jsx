import { Ionicons } from '@expo/vector-icons';

const iconMap = {
	posts: 'document-text-outline',
	about: 'rocket-outline',
	faqs: 'help-circle-outline',
	'theme-dark': 'moon-outline',
	profile: 'person-outline',
	logout: 'log-out-outline',
	home: 'home-outline',
	notification: 'notifications-outline',
	add: 'add-circle-outline',
	login: 'log-in-outline',
	'eye-outline': 'eye-outline',
	'eye-off-outline': 'eye-off-outline',
	check: 'checkmark-outline',
	'arrow-back': 'arrow-back-outline',
	'arrow-down': 'arrow-down-outline',
	camera: 'camera-outline',
	search: 'search-outline',
	heart: 'heart-outline',
	'heart-full': 'heart-sharp',
	chat: 'chatbox-outline',
	bookmark: 'bookmark-outline',
	'bookmark-full': 'bookmark-sharp',
	edit: 'pencil-outline',
	emoji: 'happy-outline',
	send: 'send',
	trash: 'trash-outline',
};

export function MyIcon({ name, size = 24, color = '#333333', weight = 'regular' }) {
	const vectorIconName = iconMap[name];

	if (!vectorIconName) {
		console.warn(`[MyIcon]: Иконка с именем "${name}" не найдена`);
		return null;
	}

	return <Ionicons name={vectorIconName} size={size} color={color} />;
}
