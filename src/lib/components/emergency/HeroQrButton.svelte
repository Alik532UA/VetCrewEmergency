<script lang="ts">
	import { settings } from '#lib/services/settings.svelte.ts';
	import { standMode } from '#lib/services/standMode.svelte.ts';

	const isUk = $derived(settings.locale === 'uk');
</script>

<button
	type="button"
	class="hero__qr"
	onclick={() => standMode.openModal()}
	aria-label={isUk ? 'QR-код для телефона' : 'QR code for phone'}
	data-testid="hero-qr-btn"
>
	<svg
		class="hero__qr-icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<rect x="3" y="3" width="7" height="7" rx="1" />
		<rect x="14" y="3" width="7" height="7" rx="1" />
		<rect x="3" y="14" width="7" height="7" rx="1" />
		<path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h1" />
	</svg>
	<span>
		<strong>{isUk ? 'QR-код' : 'QR'}</strong>
		<small>{isUk ? 'на телефон' : 'to phone'}</small>
	</span>
</button>

<style>
	.hero__qr {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.9rem 1.2rem;
		min-height: 44px;
		border-radius: var(--radius-lg);
		border: 1px solid color-mix(in srgb, var(--color-accent) 45%, transparent);
		background: color-mix(in srgb, var(--color-accent) 14%, var(--color-bg));
		color: var(--color-text);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.hero__qr:hover,
	.hero__qr:focus-visible {
		background: color-mix(in srgb, var(--color-accent) 24%, var(--color-bg));
		border-color: var(--color-accent);
	}

	.hero__qr-icon {
		width: 1.25rem;
		height: 1.25rem;
		color: var(--color-accent);
		flex-shrink: 0;
	}

	.hero__qr span {
		display: flex;
		flex-direction: column;
		line-height: 1.25;
	}

	.hero__qr small {
		color: var(--color-text-muted);
	}
</style>
