<script lang="ts">
  import { page } from "$app/state";
  import ActionLink from "#lib/components/atoms/ActionLink.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";

  const status = $derived(page.status);
  const detail = $derived(page.error?.message ?? "Erreur inattendue");
</script>

<svelte:head>
  <title>Erreur {status} — Ranked-Bolt</title>
  <meta name="description" content="Terminal sécurisé Ranked-Bolt — erreur système" />
</svelte:head>

<AuthTemplate eyebrow="ERREUR SYSTÈME" title={`[ ${status} ]`} subtitle={detail}>
  <ActionLink href="/" icon="arrow-left">RETOUR AU TABLEAU DE BORD</ActionLink>
</AuthTemplate>
