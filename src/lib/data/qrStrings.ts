import type { Locale } from '#lib/i18n/locales.ts';
import type { ContactMode } from '#lib/services/standMode.svelte.ts';

export interface QrStrings {
	title: string;
	subtitle: string;
	messengersLabel: string;
	close: string;
	modeLabel: string;
	modeOptions: Record<ContactMode, string>;
	modeHints: Record<ContactMode, string>;
	qrIconLabel: string;
	qrSublabel: string;
	callLabel: string;
	telegramLabel: string;
}

const uk: QrStrings = {
	title: 'Відкрити на телефоні',
	subtitle:
		'Відскануйте QR-код камерою телефона, щоб відкрити сайт і одразу подзвонити або написати нам у Telegram',
	messengersLabel: 'Або зв’яжіться з цього пристрою',
	close: 'Закрити',
	modeLabel: 'Режим кнопок зв’язку',
	modeOptions: {
		messengers: 'Контакти',
		adaptive: 'Авто',
		qr: 'QR-код'
	},
	modeHints: {
		messengers: 'На всіх пристроях одразу відкривається дзвінок або Telegram',
		adaptive: 'На комп’ютері одразу відкривається QR-код, на телефоні — дзвінок або Telegram',
		qr: 'На всіх пристроях одразу відкривається QR-код (режим стенда)'
	},
	qrIconLabel: 'QR-код для телефона',
	qrSublabel: 'QR-код',
	callLabel: 'Подзвонити',
	telegramLabel: 'Telegram'
};

const en: QrStrings = {
	title: 'Open on your phone',
	subtitle:
		'Scan the QR code with your phone camera to open the site and call the hotline or message us on Telegram',
	messengersLabel: 'Or contact from this device',
	close: 'Close',
	modeLabel: 'Contact button mode',
	modeOptions: {
		messengers: 'Direct',
		adaptive: 'Auto',
		qr: 'QR code'
	},
	modeHints: {
		messengers: 'Always opens phone call or Telegram directly on all devices',
		adaptive: 'Opens QR code first on desktop, direct call or Telegram on mobile',
		qr: 'Always opens QR code first on all devices (demo stand mode)'
	},
	qrIconLabel: 'QR code for phone',
	qrSublabel: 'QR code',
	callLabel: 'Call Hotline',
	telegramLabel: 'Telegram'
};

export function getQrStrings(locale: Locale): QrStrings {
	return locale === 'uk' ? uk : en;
}
