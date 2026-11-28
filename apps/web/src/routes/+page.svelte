<script lang="ts">
	import { PUBLIC_API_URL } from '$app/env/public';
	import { createApiClient } from '@rankedbolt/api-client';
	import { onMount } from 'svelte';

	const api = createApiClient(PUBLIC_API_URL);
	let status = $state('chargement...');

	onMount(async () => {
		const { data, error } = await api.health.get();
		status = error ? 'API indisponible' : data.status;
	});
</script>

<h1>rankedbolt</h1>
<p>API : {status}</p>
