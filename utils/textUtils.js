export const stripHtml = (html) =>
	typeof html === 'string'
		? html
				.replace(/<[^>]+>/g, ' ')
				.replace(/&nbsp;/g, ' ')
				.trim()
		: '';
