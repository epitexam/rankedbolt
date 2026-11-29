<script lang="ts">
import { createApiClient } from "@rankedbolt/api-client";
import { onMount } from "svelte";
import { PUBLIC_API_URL } from "$app/env/public";

const api = createApiClient(PUBLIC_API_URL);
let status = $state("loading...");

onMount(async () => {
  const { data, error } = await api.health.get();
  status = error ? "API unavailable" : data.status;
});
</script>

<h1>ranked-bolt</h1>
<p>API: {status}</p>
