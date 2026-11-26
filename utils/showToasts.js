import { showMessage } from 'react-native-flash-message';

export const showSuccessToast = (description, message = 'Success', options) => {
	showMessage({
		message,
		description,
		type: 'success',
		...options,
	});
};

export const showErrorToast = (description, message = 'Error', options) => {
	showMessage({
		message,
		description,
		type: 'danger',
		...options,
	});
};

export const showWarningToast = (description, message = 'Warning', options) => {
	showMessage({
		message,
		description,
		type: 'warning',
		...options,
	});
};

export const showInfoToast = (description, message = 'Information', options) => {
	showMessage({
		message,
		description,
		type: 'info',
		...options,
	});
};
