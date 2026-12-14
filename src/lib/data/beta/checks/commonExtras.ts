import type { BetaCheck } from '../types';

export const commonExtraChecks: readonly BetaCheck[] = [
	{
		id: 'common_9',
		category: { uk: 'Пошта', en: 'Email' },
		text: {
			uk: 'На сторінці «Про нас» натисніть адресу пошти. Мусить з’явитися повідомлення біля самої адреси з кнопкою «Відкрити пошту», а адреса — потрапити в буфер обміну: вставте її кудись.',
			en: 'On the “About” page press the email address. A message must appear beside the address itself with an «Open mail client» button, and the address must be in the clipboard — paste it somewhere.'
		},
		steps: {
			uk: [
				'Перейдіть на сторінку «Про нас» через верхнє меню.',
				'Натисніть контактну адресу електронної пошти.',
				'Перевірте повідомлення з кнопкою поруч із адресою і вставте скопійовану адресу в будь-яке текстове поле.'
			],
			en: [
				'Open «About us» from the header navigation.',
				'Click the contact email address.',
				'Verify the inline toast/action button beside the address and paste from clipboard to verify.'
			]
		},
		testid: 'about-contacts-list',
		coverage: 'testable'
	},
	{
		id: 'common_10',
		category: { uk: 'Повідомлення', en: 'Toasts' },
		text: {
			uk: 'Викличте повідомлення й тримайте на ньому курсор. Поки курсор на ньому, воно зникнути НЕ мусить.',
			en: 'Trigger a message and keep the pointer on it. While the pointer is there it must NOT disappear.'
		},
		negative: true,
		coverage: 'covered',
		test: 'tests/toast.spec.ts'
	},
	{
		id: 'common_11',
		category: { uk: 'Нагору', en: 'Back to top' },
		text: {
			uk: 'Прокрутіть сторінку вниз. Праворуч знизу мусить з’явитися кругла кнопка зі стрілкою; натиснута — плавно повертає на початок.',
			en: 'Scroll the page down. A round arrow button must appear at the bottom right; pressing it glides back to the start.'
		},
		testid: 'back-to-top-btn',
		coverage: 'testable'
	},
	{
		id: 'common_12',
		category: { uk: 'Телефон', en: 'Phone' },
		text: {
			uk: 'На телефоні натисніть кнопку меню в шапці. Пункти мусять бути рядками на всю ширину; поточна сторінка позначена не лише кольором, а й білою смужкою зліва.',
			en: 'On a phone, press the menu button in the header. Items must be full-width rows, and the current page is marked by a white bar on the left as well as by colour.'
		},
		steps: {
			uk: [
				'Відкрийте будь-яку сторінку на телефоні (або звузьте вікно) й натисніть кнопку меню в шапці.',
				'Перевірте, що пункти займають всю ширину панелі й активна сторінка виділена білою смужкою зліва.'
			],
			en: [
				'Open any page on mobile view and press the burger menu button in the header.',
				'Verify menu entries span the full width and the active route shows a left white indicator bar.'
			]
		},
		testid: 'mobile-menu-burger-btn',
		coverage: 'testable'
	},
	{
		id: 'common_13',
		category: { uk: 'Телефон', en: 'Phone' },
		text: {
			uk: 'На телефоні поверніть його горизонтально й пройдіть сторінки. Сторінка НЕ мусить їхати вбік — горизонтальної прокрутки бути не мусить ніде.',
			en: 'On a phone, turn it sideways and walk the pages. The page must NOT slide sideways — no horizontal scrolling anywhere.'
		},
		negative: true,
		coverage: 'covered',
		test: 'tests/fluid-sizing.spec.ts'
	},
	{
		id: 'common_14',
		category: { uk: 'Службове', en: 'Internal' },
		text: {
			uk: 'Пройдіть кілька сторінок. Червоної круглої кнопки з цифрою в лівому нижньому куті бути НЕ мусить — вона лише для розробника.',
			en: 'Walk a few pages. There must be NO red round button with a number in the bottom-left corner — that one is for the developer only.'
		},
		testid: 'debug-log-copy-btn',
		negative: true,
		coverage: 'manual'
	},
	{
		id: 'common_16',
		category: { uk: 'Рух', en: 'Motion' },
		text: {
			uk: 'Увімкніть у системі «зменшити рух» і відкрийте головну. Кнопка гарячої лінії мусить просто світитися рівно: проблисків бути НЕ мусить. Вимкніть налаштування й перезавантажте — проблиски мусять повернутися.',
			en: 'Turn on reduced motion in your system and open the main page. The hotline button must simply glow steadily: there must be NO flashing. Turn the setting off, reload — and the flashing must come back.'
		},
		testid: 'hero-report-link',
		negative: true,
		coverage: 'manual'
	}
];
