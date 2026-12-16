<script lang="ts">
	import { t } from '#lib/i18n/index.ts';
	import Icon from '#lib/components/ui/Icon.svelte';

	/**
	 * Кого рятуємо — п'ять кружків із підписами.
	 *
	 * У референсі це знімки видів у круглих рамках. Доки немає світлин,
	 * замість емодзі стоять лінійні іконки єдиного набору.
	 */
	const species = [
		{ key: 'species.birds', icon: 'bird' },
		{ key: 'species.largeMammals', icon: 'footprints' },
		{ key: 'species.smallMammals', icon: 'squirrel' },
		{ key: 'species.reptiles', icon: 'turtle' },
		{ key: 'species.amphibians', icon: 'fish' }
	] as const;
</script>

<ul class="species">
	{#each species as s (s.key)}
		<li class="species__item">
			<span class="species__disc" aria-hidden="true">
				<Icon name={s.icon} size="2.25rem" />
			</span>
			<span class="species__name">{t(s.key)}</span>
		</li>
	{/each}
</ul>

<style>
	.species {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(8rem, 100%), 1fr));
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.species__item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		text-align: center;
	}

	.species__disc {
		display: grid;
		place-items: center;
		width: 100%;
		max-width: 8rem;
		aspect-ratio: 1;
		border: var(--border-width) solid var(--color-border);
		border-radius: 50%;
		background: var(--color-bg-card);
		color: var(--color-accent);
	}

	.species__name {
		font-weight: 500;
	}
</style>
