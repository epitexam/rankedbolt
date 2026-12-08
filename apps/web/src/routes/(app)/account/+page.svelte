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
    sessionExpiresAt = new Date(data.session.expiresAt).toLocaleString("en-US");
  });

  async function signOut() {
    await authClient.signOut();
    await goto("/login");
  }
</script>

<svelte:head>
  <title>RANKEDBOLT — Account</title>
</svelte:head>

<PageHeader eyebrow="PERSONAL SPACE" title="Account" description="Profile and session information.">
  {#snippet actions()}
    <Button compact variant="secondary" onclick={signOut}>SIGN OUT</Button>
  {/snippet}
</PageHeader>

<div class="layout">
  <Panel title="PROFILE" index="01">
    <ul class="rows">
      <li>
        <ListRow title={user?.name ?? user?.email ?? "User"} detail="DISPLAY NAME" />
      </li>
      <li>
        <ListRow title={user?.email ?? "—"} detail="EMAIL">
          {#snippet trailing()}
            {#if user?.emailVerified}
              <StatusChip tone="normal">VERIFIED</StatusChip>
            {:else}
              <StatusChip tone="caution">UNVERIFIED</StatusChip>
            {/if}
          {/snippet}
        </ListRow>
      </li>
    </ul>
  </Panel>

  <Panel title="SESSION" index="02">
    <ul class="rows">
      <li><ListRow title="Active" detail="SESSION STATE" /></li>
      <li><ListRow title={sessionExpiresAt ?? "—"} detail="EXPIRES AT" /></li>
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
      gap: 0.75rem;
    }
  }
</style>
