<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import Button from "../atoms/Button.svelte";
  import Icon from "../atoms/Icon.svelte";
  import Input from "../atoms/Input.svelte";
  import NavLink from "../molecules/NavLink.svelte";
  import { authClient } from "#lib/auth-client.js";

  let query = $state("");
  let menuOpen = $state(false);

  const primary = [
    { label: "TABLEAU DE BORD", href: "/" },
    { label: "CLASSEMENTS", href: "/classements" },
    { label: "RAPPORTS", href: "/rapports" },
    { label: "COMPTE", href: "/compte" },
  ];

  function isActive(href: string): boolean {
    return href === "/"
      ? page.url.pathname === "/"
      : page.url.pathname.startsWith(href);
  }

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
    <a class="brand" href="/">RANKED-BOLT</a>

    <div class="search">
      <Input id="nav-search" icon="search" placeholder="RECHERCHER..." compact bind:value={query} />
    </div>

    <nav class="primary" aria-label="Navigation principale">
      {#each primary as item (item.href)}
        <NavLink
          href={item.href}
          variant={isActive(item.href) ? "solid" : "soft"}
          active={isActive(item.href)}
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
    background: var(--surface);
    border-bottom: 1px solid var(--outline-variant);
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
    min-height: 60px;
    padding-block: 0.6rem;
  }

  .brand {
    flex: none;
    font-family: var(--font-display);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--primary);
    text-decoration: none;
    white-space: nowrap;
  }

  .search {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 560px;
  }

  .primary {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: none;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .menu-toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    flex: none;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    background: var(--surface-low);
    color: var(--primary);
  }

  @media (max-width: 1279px) {
    .row-inner {
      padding-inline: 1.5rem;
    }

    .top-row {
      gap: 1rem;
    }

    .primary {
      gap: 0.4rem;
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
      top: calc(100% + 0.35rem);
      left: auto;
      right: var(--gutter);
      flex-direction: column;
      align-items: stretch;
      gap: 0.4rem;
      min-width: 260px;
      max-width: calc(100% - 2 * var(--gutter));
      padding: 0.75rem;
      margin: 0;
      background: var(--surface);
      border: 1px solid var(--outline-variant);
      border-radius: var(--radius-md);
      box-shadow: 0 8px 24px rgb(29 35 28 / 12%);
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
