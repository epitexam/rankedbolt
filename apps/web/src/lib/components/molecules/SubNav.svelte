<script lang="ts">
  import { page } from "$app/state";

  let {
    sections,
    label = "Sections",
  }: {
    sections: { label: string; href: string }[];
    label?: string;
  } = $props();

  function isActive(href: string): boolean {
    return href === "/reports"
      ? page.url.pathname === "/reports"
      : page.url.pathname.startsWith(href);
  }
</script>

<nav class="subnav" aria-label={label}>
  {#each sections as section (section.href)}
    <a
      class="subnav-link"
      class:active={isActive(section.href)}
      href={section.href}
      aria-current={isActive(section.href) ? "page" : undefined}
    >
      {section.label}
    </a>
  {/each}
</nav>

<style>
  .subnav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.3rem 0.4rem;
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
  }

  .subnav-link {
    padding: 0.3rem 0.75rem;
    border: 1px solid transparent;
    animation: link-in 200ms ease-out both;
  }

  .subnav-link:nth-child(2) {
    animation-delay: 30ms;
  }

  .subnav-link:nth-child(3) {
    animation-delay: 60ms;
  }

  .subnav-link:nth-child(4) {
    animation-delay: 90ms;
  }

  .subnav-link:nth-child(5) {
    animation-delay: 120ms;
  }

  .subnav-link:nth-child(n + 6) {
    animation-delay: 150ms;
  }

  @keyframes link-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .subnav-link {
    border-radius: var(--radius-pill);
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--on-surface-variant);
    transition:
      background-color 120ms linear,
      border-color 120ms linear,
      color 120ms linear;
  }

  .subnav-link:hover {
    border-color: var(--outline);
    background: var(--accent);
    color: var(--primary);
  }

  .subnav-link.active {
    border-color: var(--primary);
    background: var(--primary);
    color: var(--on-primary);
  }

  @media (max-width: 767px) {
    .subnav {
      flex-wrap: nowrap;
      padding-bottom: 0.35rem;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .subnav::-webkit-scrollbar {
      display: none;
    }

    .subnav-link {
      flex: none;
      white-space: nowrap;
    }
  }
</style>
