import countryList from 'react-select-country-list';

export const PROFESSIONS = ['Teacher', 'Student'];

export const SOCIAL_REGEX = {
	facebook: /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9.]+\/?$/i,
	instagram: /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?$/i,
	telegram: /^(https?:\/\/)?t\.me\/[a-zA-Z0-9_]+\/?$/,
};

export const ENGLISH_REGEX = /^[\x20-\x7E]*$/;

export const COUNTRIES = countryList().getData();
