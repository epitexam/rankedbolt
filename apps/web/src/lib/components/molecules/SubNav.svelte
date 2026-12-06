<script lang="ts">
  let {
    sections,
    activeIndex,
    label = "Sections",
  }: {
    sections: string[];
    activeIndex: number;
    label?: string;
  } = $props();

  const anchor = (section: string): string =>
    `#${section
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}`;
</script>

<nav class="subnav" aria-label={label}>
  {#each sections as section, index (section)}
    <a class="subnav-link" class:active={index === activeIndex} href={anchor(section)}>{section}</a>
  {/each}
</nav>

<style>
  .subnav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25rem;
    padding: 0.25rem 0;
  }

  .subnav-link {
    padding: 0.3rem 0.75rem;
    border-radius: var(--radius-pill);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--on-surface-variant);
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }

  .subnav-link:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .subnav-link.active {
    background: var(--primary);
    color: var(--on-primary);
  }
</style>
