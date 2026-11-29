<script lang="ts">
	interface Props {
		id: 'phone' | 'telegram' | 'qr';
		lit?: boolean;
	}

	let { id, lit = false }: Props = $props();
</script>

<div class="icon-wrap">
	<svg
		class="contact-icon"
		class:beacon-icon-a={lit && id === 'phone'}
		class:beacon-icon-b={lit && id === 'telegram'}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		{#if id === 'phone'}
			<path
				d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
			/>
		{:else if id === 'telegram'}
			<path d="m22 2-7 20-4-9-9-4Z" />
			<path d="M22 2 11 13" />
		{:else}
			<rect x="3" y="3" width="7" height="7" rx="1" />
			<rect x="14" y="3" width="7" height="7" rx="1" />
			<rect x="3" y="14" width="7" height="7" rx="1" />
			<path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h1" />
		{/if}
	</svg>
</div>

<style>
	.icon-wrap {
		display: flex;
		align-items: center;
		justify-content: center;
		color: #4a634e;
		transition:
			transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
			color 0.28s cubic-bezier(0.16, 1, 0.3, 1);
	}

	:global([data-theme='dark']) .icon-wrap {
		color: #a3b8a6;
	}

	.beacon-icon-a {
		animation-name: beacon-icon-a;
		animation-duration: calc(var(--beacon-flash) * 92);
		animation-timing-function: steps(1, end);
		animation-iteration-count: var(--beacon-runs);
	}

	.beacon-icon-b {
		animation-name: beacon-icon-b;
		animation-duration: calc(var(--beacon-flash) * 92);
		animation-timing-function: steps(1, end);
		animation-iteration-count: var(--beacon-runs);
	}

	:global(.contact-links:has(.link-item:hover)) .contact-icon,
	:global(.contact-links:has(.link-item:focus-visible)) .contact-icon {
		animation-play-state: paused;
	}

	:global(.link-item:hover) .icon-wrap,
	:global(.link-item:focus-visible) .icon-wrap {
		transform: translateY(-4px) scale(1.14);
	}

	:global(.link-item:hover) .contact-icon,
	:global(.link-item:focus-visible) .contact-icon {
		color: var(--brand-color);
		animation-play-state: paused;
		filter: drop-shadow(0 0 1.5px var(--beacon-glow)) drop-shadow(0 0 6px var(--beacon-glow))
			drop-shadow(0 0 14px var(--beacon-glow)) !important;
	}

	.contact-icon {
		width: 44px;
		height: 44px;
		display: block;
		transition:
			width 0.45s cubic-bezier(0.16, 1, 0.3, 1),
			height 0.45s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
			filter 0.28s cubic-bezier(0.16, 1, 0.3, 1),
			color 0.28s cubic-bezier(0.16, 1, 0.3, 1);
		filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.12));
	}

	:global(.is-expanded) .contact-icon {
		width: 84px;
		height: 84px;
	}

	@media (max-width: 640px) {
		:global(.is-expanded) .contact-icon {
			width: 60px;
			height: 60px;
		}
	}
</style>
