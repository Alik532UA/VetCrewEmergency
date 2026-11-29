// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { buildQrTargetUrl } from './qrUrl';

describe('buildQrTargetUrl', () => {
	it('прибирає службові параметри stand, debug, hotkeys і зберігає решту URL', () => {
		const cleaned = buildQrTargetUrl(
			'https://vet-crew-emergency.org/en/library?foo=bar&stand=qr&debug=1&hotkeys=off#section'
		);
		expect(cleaned).toBe('https://vet-crew-emergency.org/en/library?foo=bar#section');
	});

	it('повертає вихідний рядок, якщо URL невалідний', () => {
		expect(buildQrTargetUrl('not-a-valid-url')).toBe('not-a-valid-url');
	});
});
