<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import QRCode from 'qrcode';
	import { HOTLINE, REPORT_URL } from '#lib/config.ts';
	import { settings } from '#lib/services/settings.svelte.ts';
	import { getQrStrings } from '#lib/data/qrStrings.ts';
	import { buildQrTargetUrl } from '#lib/services/qrUrl.ts';
	import { standMode } from '#lib/services/standMode.svelte.ts';
	import { focusTrap } from '#lib/utils/focusTrap.ts';
	import Icon from '#lib/components/ui/Icon.svelte';
	import StandModeSegmented from './StandModeSegmented.svelte';

	/** Тривалість утримання (мс) на QR-коді для відкриття/закриття прихованого меню режиму. */
	const LONG_PRESS_MS = 750;

	const qrStrings = $derived(getQrStrings(settings.locale));

	let qrDataUrl = $state('');
	let showStandMenu = $state(false);
	let holdTimer: ReturnType<typeof setTimeout> | undefined;

	onMount(async () => {
		const targetUrl = buildQrTargetUrl(window.location.href);
		try {
			const svg = await QRCode.toString(targetUrl, {
				type: 'svg',
				margin: 2,
				width: 220,
				color: {
					dark: '#111827',
					light: '#ffffff'
				}
			});
			qrDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
		} catch {
			qrDataUrl = '';
		}
	});

	onDestroy(() => {
		clearHoldTimer();
	});

	function clearHoldTimer() {
		if (holdTimer !== undefined) {
			clearTimeout(holdTimer);
			holdTimer = undefined;
		}
	}

	function handleQrPointerDown() {
		clearHoldTimer();
		holdTimer = setTimeout(() => {
			showStandMenu = !showStandMenu;
			holdTimer = undefined;
		}, LONG_PRESS_MS);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			standMode.closeModal();
		}
	}
</script>

<div
	class="qr-backdrop"
	role="dialog"
	aria-modal="true"
	aria-labelledby="qr-modal-title"
	data-testid="qr-modal-overlay"
	tabindex="-1"
	onclick={(e) => {
		if (e.target === e.currentTarget) standMode.closeModal();
	}}
	onkeydown={handleKeydown}
	use:focusTrap
>
	<div class="qr-card" data-testid="qr-modal-card">
		<button
			type="button"
			class="qr-close-btn"
			data-testid="qr-modal-close-btn"
			aria-label={qrStrings.close}
			onclick={() => standMode.closeModal()}
		>
			<Icon name="close" size="1.25rem" />
		</button>

		<h2 id="qr-modal-title" class="qr-title">{qrStrings.title}</h2>
		<p class="qr-subtitle">{qrStrings.subtitle}</p>

		<!-- Прихований жест для адміністратора стенда: затискання на QR відкриває/закриває перемикач режиму;
		     для відвідувачів рамка QR не є інтерактивним контролом, тому ролі немає свідомо
		     (адміністративний перемикач також дублюється через ?stand=messengers|adaptive|qr). -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="qr-frame"
			data-testid="qr-code-container"
			onpointerdown={handleQrPointerDown}
			onpointerup={clearHoldTimer}
			onpointerleave={clearHoldTimer}
			onpointercancel={clearHoldTimer}
			oncontextmenu={(e) => e.preventDefault()}
		>
			{#if qrDataUrl}
				<img
					src={qrDataUrl}
					alt={qrStrings.title}
					class="qr-image"
					width="200"
					height="200"
					loading="eager"
					decoding="async"
				/>
			{/if}
		</div>

		{#if showStandMenu}
			<StandModeSegmented {qrStrings} />
		{/if}

		<div class="qr-channels">
			<span class="qr-channels-label">{qrStrings.messengersLabel}</span>
			<div class="qr-channels-row">
				<a
					href="tel:{HOTLINE.tel}"
					class="qr-channel-link qr-channel-link--phone"
					data-testid="qr-modal-phone-link"
					aria-label="{qrStrings.callLabel}: {HOTLINE.display}"
				>
					<Icon name="phone" size="1.1rem" />
					<span>{HOTLINE.display}</span>
				</a>
				<a
					href={REPORT_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="qr-channel-link qr-channel-link--telegram"
					data-testid="qr-modal-telegram-link"
					aria-label={qrStrings.telegramLabel}
				>
					<Icon name="telegram" size="1.1rem" />
					<span>{qrStrings.telegramLabel}</span>
				</a>
			</div>
		</div>
	</div>
</div>

<style>
	.qr-backdrop {
		position: fixed;
		inset: 0;
		z-index: 10000;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		background: rgba(0, 0, 0, 0.55);
		-webkit-backdrop-filter: blur(8px);
		backdrop-filter: blur(8px);
	}

	.qr-card {
		position: relative;
		width: min(100%, 400px);
		padding: 28px 24px 24px;
		border-radius: var(--radius-lg);
		background: var(--color-bg-card);
		border: 1px solid var(--color-border);
		color: var(--color-text);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 14px;
		box-shadow: var(--shadow-xl);
	}

	.qr-close-btn {
		position: absolute;
		top: 14px;
		right: 14px;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--color-border-alpha);
		background: transparent;
		color: var(--color-text);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	.qr-title {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 700;
		padding-inline: 36px;
	}

	.qr-subtitle {
		margin: 0;
		font-size: 0.92rem;
		line-height: 1.45;
		color: var(--color-text-muted);
	}

	.qr-frame {
		width: 220px;
		height: 220px;
		padding: 10px;
		border-radius: var(--radius-lg);
		background: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		touch-action: none;
		box-shadow: var(--shadow-md);
	}

	.qr-frame .qr-image {
		width: 100%;
		height: 100%;
		display: block;
		pointer-events: none;
	}

	.qr-channels {
		width: 100%;
		padding-top: 12px;
		border-top: 1px solid var(--color-border);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}

	.qr-channels-label {
		font-size: 0.85rem;
		color: var(--color-text-muted);
	}

	.qr-channels-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 10px;
		width: 100%;
	}

	.qr-channel-link {
		min-height: 44px;
		padding: 0 14px;
		border-radius: var(--radius-md);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		font-size: 0.88rem;
		font-weight: 700;
		text-decoration: none;
		transition: background-color var(--transition-fast);
	}

	.qr-channel-link--phone {
		background: var(--color-secondary);
		color: var(--color-text-on-secondary);
	}

	.qr-channel-link--phone:hover {
		background: var(--color-secondary-light);
	}

	.qr-channel-link--telegram {
		background: var(--color-tertiary);
		color: var(--color-text-on-tertiary);
	}

	.qr-channel-link--telegram:hover {
		background: var(--color-tertiary-light);
	}
</style>
