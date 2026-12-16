<script lang="ts">
	import { settings } from '#lib/services/settings.svelte.ts';
	import { standMode } from '#lib/services/standMode.svelte.ts';
	import { beaconRuns } from '#lib/utils/twinActions.svelte.ts';
	import { HOTLINE, REPORT_URL } from '#lib/config.ts';
	import ContactIconSvg from './ContactIconSvg.svelte';

	interface Props {
		isExpanded?: boolean;
		isShiftedUp?: boolean;
	}

	let { isExpanded = false, isShiftedUp = false }: Props = $props();
	let isUk = $derived(settings.locale === 'uk');
	const qrLabel = $derived(
		isUk
			? { icon: 'QR-код для телефона', sub: 'QR-код' }
			: { icon: 'QR code for phone', sub: 'QR code' }
	);
	const lit = $derived(settings.beacons !== 'off');
	const runs = $derived(beaconRuns(settings.beacons, 1));

	const channels = $derived([
		{
			id: 'phone',
			name: isUk ? 'Подзвонити' : 'Call Hotline',
			url: `tel:${HOTLINE.tel}`,
			sublabel: isUk ? 'Подзвонити' : 'Call',
			tooltip: HOTLINE.display,
			brandColor: 'var(--beacon-red)'
		},
		{
			id: 'telegram',
			name: isUk ? 'Написати в Telegram' : 'Message on Telegram',
			url: REPORT_URL,
			sublabel: isUk ? 'Написати' : 'Telegram',
			tooltip: '@VetCrewEmergency',
			brandColor: 'var(--beacon-blue)'
		}
	]);
</script>

<div
	class="contact-container"
	class:is-expanded={isExpanded}
	class:is-shifted-up={isShiftedUp}
	style="--beacon-runs: {runs};"
>
	<nav class="contact-links" aria-label="Vet Crew Actions">
		{#each channels as item (item.id)}
			<a
				href={item.url}
				target={item.id === 'telegram' ? '_blank' : undefined}
				rel={item.id === 'telegram' ? 'noopener noreferrer' : undefined}
				class="link-item channel-{item.id}"
				style="--brand-color: {item.brandColor};"
				onclick={(e) => standMode.handleContactClick(e)}
				aria-label={item.name}
			>
				<ContactIconSvg id={item.id as 'phone' | 'telegram'} {lit} />
				<span class="link-sublabel">{item.sublabel}</span>
				<span class="tooltip">{item.tooltip}</span>
			</a>
		{/each}
		<button
			type="button"
			class="link-item channel-qr"
			style="--brand-color: var(--color-accent);"
			onclick={() => standMode.openModal()}
			aria-label={qrLabel.icon}
			data-testid="contact-qr-btn"
		>
			<ContactIconSvg id="qr" />
			<span class="link-sublabel">{qrLabel.sub}</span>
			<span class="tooltip">{qrLabel.icon}</span>
		</button>
	</nav>
</div>

<style>
	.contact-container {
		position: fixed;
		bottom: 3.2rem;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		z-index: 20;
		pointer-events: none;
		transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
		will-change: transform;
	}

	.contact-container.is-shifted-up {
		transform: translateY(-90px);
	}

	.contact-links {
		display: grid;
		grid-template-columns: repeat(3, 100px);
		justify-items: center;
		align-items: center;
		padding: 0.25rem 1rem;
		pointer-events: auto;
		transition: grid-template-columns 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.is-expanded .contact-links {
		grid-template-columns: repeat(3, 136px);
	}

	.link-item {
		position: relative;
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		text-decoration: none;
		outline: none;
		background: none;
		border: none;
		padding: 0;
		font: inherit;
		cursor: pointer;
	}

	.channel-phone {
		--beacon-glow: color-mix(in srgb, var(--beacon-red), transparent var(--beacon-fade));
	}

	.channel-telegram {
		--beacon-glow: color-mix(in srgb, var(--beacon-blue), transparent var(--beacon-fade));
	}

	.channel-qr {
		--beacon-glow: color-mix(in srgb, var(--color-accent), transparent var(--beacon-fade));
	}

	.link-sublabel {
		display: block;
		margin-top: 10px;
		font-size: 0.92rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		color: #0c1c10;
		opacity: 0;
		max-height: 0;
		overflow: hidden;
		transform: translateY(6px);
		transition:
			opacity 0.4s ease,
			transform 0.4s ease,
			max-height 0.4s ease;
		pointer-events: none;
		white-space: nowrap;
	}

	:global([data-theme='dark']) .link-sublabel {
		color: #f0f4f0;
	}

	.is-expanded .link-sublabel {
		opacity: 1;
		max-height: 28px;
		transform: translateY(0);
	}

	.tooltip {
		position: absolute;
		bottom: calc(100% + 14px);
		padding: 6px 14px;
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		white-space: nowrap;
		background: #e6ede6;
		color: #0c1c10;
		border: 1px solid rgba(19, 55, 27, 0.15);
		border-radius: 8px;
		pointer-events: none;
		opacity: 0;
		transform: translateY(6px) scale(0.95);
		transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
		z-index: 60;
	}

	:global([data-theme='dark']) .tooltip {
		background: #19321e;
		color: #f0f4f0;
		border-color: rgba(255, 255, 255, 0.15);
	}

	.is-expanded .tooltip {
		display: none;
	}

	.link-item:hover .tooltip,
	.link-item:focus-visible .tooltip {
		opacity: 1;
		transform: translateY(0) scale(1);
		border-color: var(--brand-color);
	}

	@media (max-width: 640px) {
		.contact-container {
			bottom: 2rem;
		}
		.contact-links {
			grid-template-columns: repeat(3, 82px);
		}
		.is-expanded .contact-links {
			grid-template-columns: repeat(3, 98px);
		}
		.link-item {
			padding: 4px 2px;
			container-type: inline-size;
		}
		.link-sublabel,
		.is-expanded .link-sublabel {
			font-size: clamp(0.55rem, 2.8vw, 0.85rem);
			font-size: clamp(0.55rem, 9.4cqw, 0.85rem);
			letter-spacing: -0.015em;
			margin-top: 6px;
			width: 100%;
			text-align: center;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: clip;
		}
	}
</style>
