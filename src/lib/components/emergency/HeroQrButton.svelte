<script lang="ts">
	import { settings } from '#lib/services/settings.svelte.ts';
	import { standMode } from '#lib/services/standMode.svelte.ts';

	const isUk = $derived(settings.locale === 'uk');
</script>

<button
	type="button"
	class="hero__qr"
	onclick={() => standMode.openModal()}
	data-testid="hero-qr-btn"
>
	<svg
		class="hero__qr-icon"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<rect x="3" y="3" width="7" height="7" rx="1" />
		<rect x="14" y="3" width="7" height="7" rx="1" />
		<rect x="3" y="14" width="7" height="7" rx="1" />
		<path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h1" />
	</svg>
	<span class="hero__qr-label">
		{isUk ? 'QR-код на телефон' : 'QR code to phone'}
	</span>
</button>

<style>
	.hero__qr {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.75rem;
		min-height: 44px;
		border-radius: var(--radius-md);
		border: 1px solid transparent;
		background: transparent;
		color: var(--color-text-muted);
		font: inherit;
		font-size: 0.875rem;
		text-align: left;
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast);
	}

	.hero__qr:hover,
	.hero__qr:focus-visible {
		background: var(--control-surface);
		border-color: var(--color-border);
		color: var(--color-text);
	}

	.hero__qr-icon {
		width: 1.125rem;
		height: 1.125rem;
		color: var(--color-accent);
		flex-shrink: 0;
	}

	.hero__qr-label {
		font-weight: 500;
	}
</style>
