// import { Ionicons } from '@expo/vector-icons';
import { Entypo, FontAwesome5, Ionicons } from '@expo/vector-icons';

const iconMap = {
	posts: { Library: Ionicons, name: 'document-text-outline' },
	about: { Library: Ionicons, name: 'rocket-outline' },
	faqs: { Library: Ionicons, name: 'help-circle-outline' },
	'theme-dark': { Library: Ionicons, name: 'moon-outline' },
	profile: { Library: Ionicons, name: 'person-outline' },
	logout: { Library: Ionicons, name: 'log-out-outline' },
	home: { Library: Ionicons, name: 'home-outline' },
	notification: { Library: Ionicons, name: 'notifications-outline' },
	add: { Library: Ionicons, name: 'add-circle-outline' },
	login: { Library: Ionicons, name: 'log-in-outline' },
	'eye-outline': { Library: Ionicons, name: 'eye-outline' },
	'eye-off-outline': { Library: Ionicons, name: 'eye-off-outline' },
	check: { Library: Ionicons, name: 'checkmark-outline' },
	'arrow-back': { Library: Ionicons, name: 'arrow-back-outline' },
	'arrow-down': { Library: Ionicons, name: 'arrow-down-outline' },
	camera: { Library: Ionicons, name: 'camera-outline' },
	search: { Library: Ionicons, name: 'search-outline' },
	heart: { Library: Ionicons, name: 'heart-outline' },
	'heart-full': { Library: Ionicons, name: 'heart-sharp' },
	chat: { Library: Ionicons, name: 'chatbox-outline' },
	bookmark: { Library: Ionicons, name: 'bookmark-outline' },
	'bookmark-full': { Library: Ionicons, name: 'bookmark-sharp' },
	edit: { Library: Ionicons, name: 'pencil-outline' },
	emoji: { Library: Ionicons, name: 'happy-outline' },
	send: { Library: Ionicons, name: 'send' },
	trash: { Library: Ionicons, name: 'trash-outline' },
	minus: { Library: Ionicons, name: 'minus-circle' },
	plus: { Library: Ionicons, name: 'plus-circle' },
	sparkles: { Library: Ionicons, name: 'sparkles-outline' },
	video: { Library: Ionicons, name: 'videocam-outline' },
	play: { Library: Ionicons, name: 'play-circle-outline' },
	linkedin: { Library: FontAwesome5, name: 'linkedin' },
	facebook: { Library: FontAwesome5, name: 'facebook' },
	telegram: { Library: FontAwesome5, name: 'telegram' },
	dot: { Library: Entypo, name: 'dot-single' },
};

// const iconMap = {
// 	posts: 'document-text-outline',
// 	about: 'rocket-outline',
// 	faqs: 'help-circle-outline',
// 	'theme-dark': 'moon-outline',
// 	profile: 'person-outline',
// 	logout: 'log-out-outline',
// 	home: 'home-outline',
// 	notification: 'notifications-outline',
// 	add: 'add-circle-outline',
// 	login: 'log-in-outline',
// 	'eye-outline': 'eye-outline',
// 	'eye-off-outline': 'eye-off-outline',
// 	check: 'checkmark-outline',
// 	'arrow-back': 'arrow-back-outline',
// 	'arrow-down': 'arrow-down-outline',
// 	camera: 'camera-outline',
// 	search: 'search-outline',
// 	heart: 'heart-outline',
// 	'heart-full': 'heart-sharp',
// 	chat: 'chatbox-outline',
// 	bookmark: 'bookmark-outline',
// 	'bookmark-full': 'bookmark-sharp',
// 	edit: 'pencil-outline',
// 	emoji: 'happy-outline',
// 	send: 'send',
// 	trash: 'trash-outline',
// 	minus: 'minus-circle',
// 	plus: 'plus-circle',
// 	sparkles: 'sparkles-outline',
// 	video: 'videocam-outline',
// 	play: 'play-circle-outline',
// };

export function MyIcon({ name, size = 24, color = '#333333', weight = 'regular' }) {
	// const vectorIconName = iconMap[name];
	const entry = iconMap[name];

	// if (!vectorIconName) {
	// 	console.warn(`[MyIcon]: Иконка с именем "${name}" не найдена`);
	// 	return null;
	// }
	if (!entry) {
		console.warn(`[MyIcon]: Иконка с именем "${name}" не найдена`);
		return null;
	}

	const { Library, name: iconName, solid } = entry;
	// return <Ionicons name={vectorIconName} size={size} color={color} />;
	return <Library name={iconName} size={size} color={color} {...(solid ? { solid: true } : {})} />;
}
