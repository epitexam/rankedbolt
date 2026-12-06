<script lang="ts">
  import { page } from "$app/state";
  import ActionLink from "#lib/components/atoms/ActionLink.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";

  const status = $derived(page.status);
  const detail = $derived(page.error?.message ?? "Unexpected error");
</script>

<svelte:head>
  <title>Error {status} — RANKEDBOLT</title>
  <meta name="description" content="RANKEDBOLT secure terminal — system error" />
</svelte:head>

<AuthTemplate eyebrow="SYSTEM ERROR" title={`[ ${status} ]`} subtitle={detail}>
  <ActionLink href="/" icon="arrow-left">BACK TO DASHBOARD</ActionLink>
</AuthTemplate>
