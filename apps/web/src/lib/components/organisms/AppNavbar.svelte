<script lang="ts">
  import { goto } from "$app/navigation";
  import Button from "../atoms/Button.svelte";
  import Icon from "../atoms/Icon.svelte";
  import Input from "../atoms/Input.svelte";
  import NavLink from "../molecules/NavLink.svelte";
  import { authClient } from "#lib/auth-client.js";

  let query = $state("");
  let menuOpen = $state(false);

  const primary = [
    { label: "TABLEAU DE BORD", href: "/", variant: "solid" as const },
    { label: "CLASSEMENTS", href: "/", variant: "soft" as const },
    { label: "RAPPORTS", href: "/", variant: "soft" as const },
    { label: "COMPTE", href: "/", variant: "soft" as const },
  ];

  // Secondary navigation is deferred until the backend exposes the matching routes.

  async function signOut() {
    await authClient.signOut();
    await goto("/login");
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === "Escape") menuOpen = false;
  }}
/>

<header class="navbar" class:menu-open={menuOpen}>
  <div class="row-inner top-row">
    <a class="brand" href="/">RANKED-BOLT <span>/ ANALYTIQUE</span></a>

    <div class="search">
      <Input id="nav-search" icon="search" placeholder="RECHERCHER..." compact bind:value={query} />
    </div>

    <nav class="primary" aria-label="Navigation principale">
      {#each primary as item, index (item.label)}
        <NavLink
          href={item.href}
          variant={item.variant}
          active={index === 0}
          onclick={() => (menuOpen = false)}
        >
          {item.label}
        </NavLink>
      {/each}
      <Button compact variant="secondary" onclick={signOut}>DÉCONNEXION</Button>
    </nav>

    <button
      class="menu-toggle"
      type="button"
      aria-label="Afficher le menu"
      aria-expanded={menuOpen}
      onclick={() => (menuOpen = !menuOpen)}
    >
      <Icon name="menu" size={18} />
    </button>
  </div>
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 10;
    width: 100%;
    max-width: none;
    margin: 0;
    background: var(--band);
    border-bottom: 2px solid var(--accent);
  }

  .row-inner {
    width: 100%;
    padding-inline: var(--gutter-desktop);
  }

  .top-row {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    min-height: 56px;
    padding-block: 0.5rem;
  }

  .brand {
    flex: none;
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--on-band);
    text-decoration: none;
    white-space: nowrap;
  }

  .brand span {
    font-family: var(--font-mono);
    font-weight: 500;
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--on-band-variant);
  }

  .search {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 600px;
  }

  .primary {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: none;
    flex-wrap: wrap;
    justify-content: flex-end;
    --on-surface: var(--on-band);
    --on-surface-variant: var(--on-band-variant);
  }

  .primary :global(.nav-link.solid) {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--primary);
  }

  .primary :global(.nav-link.soft) {
    background: transparent;
    border: 1px solid var(--on-band-variant);
    color: var(--on-band);
  }

  .primary :global(.nav-link.soft:hover) {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--primary);
  }

  .primary :global(.button.secondary) {
    background: transparent;
    border: 1px solid var(--on-band-variant);
    color: var(--on-band);
  }

  .primary :global(.button.secondary:hover) {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--primary);
  }

  .menu-toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex: none;
    border: 1px solid var(--on-band-variant);
    background: transparent;
    color: var(--on-band);
  }

  @media (max-width: 1279px) {
    .row-inner {
      padding-inline: 1.5rem;
    }

    .top-row {
      gap: 1rem;
    }

    .primary {
      gap: 0.5rem;
    }
  }

  @media (max-width: 1023px) {
    .row-inner {
      padding-inline: var(--gutter);
    }

    .top-row {
      flex-wrap: nowrap;
      gap: 1rem;
    }

    .search {
      max-width: 420px;
    }

    .primary {
      display: none;
      position: absolute;
      top: calc(100% - 0.25rem);
      left: auto;
      right: var(--gutter);
      flex-direction: column;
      align-items: stretch;
      gap: 0.35rem;
      min-width: 280px;
      max-width: calc(100% - 2 * var(--gutter));
      padding: 0.75rem;
      margin: 0;
      background: var(--band);
      border: 1px solid var(--accent);
      z-index: 20;
    }

    .menu-open .primary {
      display: flex;
    }

    .menu-toggle {
      display: inline-flex;
      margin-left: auto;
    }

  }

  @media (max-width: 767px) {
    .top-row {
      gap: 0.75rem;
    }

    .search {
      max-width: 240px;
    }

    .primary {
      left: var(--gutter);
      right: var(--gutter);
      min-width: 0;
    }
  }
</style>
