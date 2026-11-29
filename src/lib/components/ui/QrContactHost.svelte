<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { standMode } from '$lib/services/standMode.svelte';

	$effect(() => {
		if (browser) standMode.applyParam(page.url.searchParams.get('stand'));
	});
</script>

{#if standMode.modalOpen}
	{#await import('$lib/components/ui/QrContactModal.svelte') then { default: QrContactModal }}<QrContactModal
		/>{/await}
{/if}
