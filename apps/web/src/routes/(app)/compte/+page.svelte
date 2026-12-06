<script lang="ts">
import { goto } from "$app/navigation";
import { onMount } from "svelte";
import Button from "#lib/components/atoms/Button.svelte";
import StatusChip from "#lib/components/atoms/StatusChip.svelte";
import ListRow from "#lib/components/molecules/ListRow.svelte";
import PageHeader from "#lib/components/organisms/PageHeader.svelte";
import Panel from "#lib/components/organisms/Panel.svelte";
import { authClient } from "#lib/auth-client.js";

let user = $state<{ name?: string; email?: string; emailVerified?: boolean } | null>(null);
let sessionExpiresAt = $state<string | null>(null);

onMount(async () => {
  const { data, error } = await authClient.getSession();
  if (error || !data) return;
  user = data.user;
  sessionExpiresAt = new Date(data.session.expiresAt).toLocaleString("fr-FR");
});

async function signOut() {
  await authClient.signOut();
  await goto("/login");
}
</script>

<svelte:head>
  <title>Compte — Ranked-Bolt</title>
</svelte:head>

<PageHeader
  eyebrow="ESPACE PERSONNEL"
  title="Compte"
  description="Informations de profil et de session de votre espace."
>
  {#snippet actions()}
    <Button compact variant="secondary" onclick={signOut}>DÉCONNEXION</Button>
  {/snippet}
</PageHeader>

<div class="layout">
  <Panel title="Profil">
    <ul class="rows">
      <li>
        <ListRow
          title={user?.name ?? user?.email ?? "Utilisateur"}
          detail="Nom affiché"
        />
      </li>
      <li>
        <ListRow
          title={user?.email ?? "—"}
          detail="Adresse email"
        >
          {#snippet trailing()}
            {#if user?.emailVerified}
              <StatusChip tone="normal">VÉRIFIÉ</StatusChip>
            {:else}
              <StatusChip tone="caution">À VÉRIFIER</StatusChip>
            {/if}
          {/snippet}
        </ListRow>
      </li>
    </ul>
  </Panel>

  <Panel title="Session">
    <ul class="rows">
      <li>
        <ListRow title="État" detail="Session active" />
      </li>
      <li>
        <ListRow title="Expiration" detail={sessionExpiresAt ?? "—"} />
      </li>
    </ul>
  </Panel>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    align-items: start;
  }

  .rows {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  @media (max-width: 1023px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }
</style>
