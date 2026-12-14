import type { BetaCheck } from '../types';
import { commonExtraChecks } from './commonExtras';

/**
 * Everything that is the same on every page: header, pickers, scrollbar, toasts,
 * footer. This tab claims no route of its own — the chrome has none.
 */
const commonMainChecks: readonly BetaCheck[] = [
	{
		id: 'common_1',
		category: { uk: 'Тема', en: 'Theme' },
		text: {
			uk: 'Натисніть кнопку налаштувань у шапці. Мусить відкритися одне меню з трьох груп — тема, стиль, мова, — у кожній позначено поточний вибір; вибір теми одразу міняє кольори сторінки.',
			en: 'Press the settings button in the header. One menu must open with three groups — theme, style, language — each showing the current choice; picking a theme changes the page colours at once.'
		},
		steps: {
			uk: [
				'Натисніть кнопку «Налаштування» у правому краї шапки.',
				'Перевірте наявність трьох груп: «Тема», «Стиль» і «Мова», із позначеним поточним вибором у кожній.',
				'Оберіть іншу тему зі списку й переконайтеся, що кольори сторінки змінилися одразу.'
			],
			en: [
				'Press the «Settings» button on the right side of the header.',
				'Confirm all three groups appear — «Theme», «Style», and «Language» — each marking its current option.',
				'Select another theme and verify page colours change immediately.'
			]
		},
		testid: 'settings-toggle-btn',
		// Було `covered` з посиланням на `tests/ui.spec.ts` — файл приїхав копією з
		// adoptananimal, 89 із 95 його перевірок падали, і його видалено. Пункт
		// перевіряється руками, як і має: жоден автотест його не робить.
		coverage: 'testable'
	},
	{
		id: 'common_15',
		category: { uk: 'Тема', en: 'Theme' },
		text: {
			uk: 'На комп’ютері відкрийте налаштування й наведіть курсор на тему, якою ЗАРАЗ не користуєтесь, не натискаючи. Сторінка мусить показати цю тему цілком, а щойно курсор піде — повернутися до попередньої. Наведення на стиль чи мову теми міняти НЕ мусить.',
			en: 'On a desktop, open the settings and hover a theme you are NOT using, without clicking. The page must show that theme in full and return to the previous one as soon as the pointer leaves. Hovering a style or a language must NOT change the theme.'
		},
		steps: {
			uk: [
				'Натисніть кнопку «Налаштування» в шапці на комп’ютері.',
				'Наведіть курсор на іншу тему в групі «Тема», не натискаючи, і перевірте передперегляд на сторінці.',
				'Відведіть курсор на інший пункт у групах «Стиль» чи «Мова» і переконайтеся, що повернулася попередня тема.'
			],
			en: [
				'Open «Settings» in the header on a desktop.',
				'Hover an inactive theme under «Theme» without clicking and check the live page preview.',
				'Move the pointer over an option in «Style» or «Language» and verify the previous theme returns.'
			]
		},
		testid: 'settings-menu',
		coverage: 'manual'
	},
	{
		id: 'common_2',
		category: { uk: 'Тема', en: 'Theme' },
		text: {
			uk: 'Оберіть тему, перезавантажте сторінку клавішею F5. Обрана тема мусить лишитися; білого спалаху між завантаженням і кольорами бути НЕ мусить.',
			en: 'Pick a theme, then reload with F5. The theme must survive, and there must be NO white flash between the load and the colours.'
		},
		negative: true,
		coverage: 'manual'
	},
	{
		id: 'common_3',
		category: { uk: 'Тема', en: 'Theme' },
		text: {
			uk: 'Пройдіть обидві теми на цій сторінці. У кожній усі написи мусять читатися; напису, що зливається з тлом, бути НЕ мусить.',
			en: 'Walk through both themes on this page. Every label must stay readable in each; no label may blend into its background.'
		},
		negative: true,
		coverage: 'covered',
		test: 'tests/a11y.spec.ts'
	},
	{
		id: 'common_4',
		category: { uk: 'Вигляд', en: 'Style' },
		text: {
			uk: 'У налаштуваннях знайдіть групу «Стиль». Мусить бути рівно два варіанти; перемикання міняє форму кутів у кнопок і карток, а кольори лишає ті самі.',
			en: 'Find the “Style” group in the settings. There must be exactly two options; switching changes the corner shapes of buttons and cards and leaves the colours alone.'
		},
		steps: {
			uk: [
				'Натисніть кнопку «Налаштування» у шапці сайту.',
				'У групі «Стиль» перемкніть між двома доступними варіантами оформлення.',
				'Порівняйте кути кнопок і карток, переконавшись, що палітра лишилася незмінною.'
			],
			en: [
				'Open «Settings» in the site header.',
				'Toggle between the two options in the «Style» group.',
				'Check that button and card corner shapes change while colours stay identical.'
			]
		},
		testid: 'settings-toggle-btn',
		// `tests/skin-overrides.spec.ts` видалено разом із чужим `/adopt/cat` і
		// `.animal-card`, на яких він стояв. Сама вимога — щоб скін перемагав власне
		// правило компонента — лишилася під наглядом `src/style-overrides.test.ts`,
		// але цей пункт про ВИГЛЯД кутів, і його дивляться очима.
		coverage: 'testable'
	},
	{
		id: 'common_5',
		category: { uk: 'Мова', en: 'Language' },
		text: {
			uk: 'У налаштуваннях оберіть English. Адреса мусить початися з /en/, а всі підписи стати англійськими — включно з шапкою й підвалом.',
			en: 'Pick English in the settings. The address must start with /en/ and every label must turn English — header and footer included.'
		},
		steps: {
			uk: [
				'Відкрийте меню «Налаштування» в шапці сайту.',
				'У групі «Мова» виберіть English.',
				'Перевірте префікс /en/ в адресі та англійські підписи в шапці й підвалі.'
			],
			en: [
				'Open the «Settings» menu in the site header.',
				'Select English in the «Language» group.',
				'Check the /en/ URL prefix and English labels across header and footer.'
			]
		},
		testid: 'settings-toggle-btn',
		coverage: 'covered',
		test: 'tests/i18n.spec.ts'
	},
	{
		id: 'common_6',
		category: { uk: 'Мова', en: 'Language' },
		text: {
			uk: 'Перемкніться на English і назад на українську. Змішаних підписів — половина однією мовою, половина іншою — лишитися НЕ мусить.',
			en: 'Switch to English and back to Ukrainian. No mixed labels — half in one language, half in the other — may be left.'
		},
		steps: {
			uk: [
				'Натисніть «Налаштування» → «Мова» та оберіть English.',
				'Знову відкрийте «Налаштування» → «Мова» й оберіть українську.',
				'Перегляньте сторінку згори донизу, перевіряючи відсутність неперекладених підписів.'
			],
			en: [
				'Open «Settings» → «Language» and switch to English.',
				'Reopen «Settings» → «Language» and switch back to Ukrainian.',
				'Scan the page from top to bottom to confirm no mixed-language labels remain.'
			]
		},
		testid: 'settings-toggle-btn',
		negative: true,
		coverage: 'manual'
	},
	{
		id: 'common_7',
		category: { uk: 'Смуга прокрутки', en: 'Scrollbar' },
		text: {
			uk: 'Клацніть правою кнопкою по смузі прокрутки справа. Мусить відкритися меню з чотирьох варіантів; візуальна мінімапа показує зменшену копію сторінки з фотографіями.',
			en: 'Right-click the scrollbar on the right. A menu of four options must open; the visual minimap shows a shrunken copy of the page, photographs and all.'
		},
		steps: {
			uk: [
				'На широкому екрані наведіть курсор на праву смугу прокрутки й натисніть праву кнопку миші.',
				'Огляньте меню з чотирьох варіантів смуги прокрутки та виберіть візуальну мінімапу.',
				'Переконайтеся, що праворуч з’явилася зменшена копія сторінки разом із фотографіями.'
			],
			en: [
				'On desktop hover the scrollbar along the right edge and right-click.',
				'Inspect the four scrollbar modes and select the visual minimap.',
				'Verify a shrunken preview of the page including photographs appears.'
			]
		},
		testid: 'page-scrollbar-container',
		coverage: 'testable'
	},
	{
		id: 'common_8',
		category: { uk: 'Смуга прокрутки', en: 'Scrollbar' },
		text: {
			uk: 'Увімкніть візуальну мінімапу й натисніть Tab кілька разів. Фокус НЕ мусить заходити в мінімапу — рамка ходить лише по справжній сторінці.',
			en: 'Turn the visual minimap on and press Tab a few times. Focus must NOT enter the minimap — the ring stays on the real page.'
		},
		steps: {
			uk: [
				'Клацніть правою кнопкою по смузі прокрутки та ввімкніть візуальну мінімапу.',
				'Натисніть клавішу Tab щонайменше 5 разів і простежте за рамкою фокуса на елементах сторінки.'
			],
			en: [
				'Right-click the scrollbar and switch on the visual minimap.',
				'Press Tab several times and confirm the focus ring never enters the minimap.'
			]
		},
		testid: 'minimap-container',
		negative: true,
		coverage: 'covered',
		test: 'tests/scrollbar.spec.ts'
	}
];

export const commonChecks: readonly BetaCheck[] = [...commonMainChecks, ...commonExtraChecks];
