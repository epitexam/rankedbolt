<script lang="ts">
  let {
    stats,
    variant = "paper",
  }: {
    stats: { label: string; value: string; delta?: string; direction?: "up" | "down" }[];
    variant?: "paper" | "ink";
  } = $props();
</script>

<div class="strip {variant}">
  {#each stats as stat, i (stat.label)}
    <div class="stat" style:--i={i}>
      <span class="label">{stat.label}</span>
      <span class="value">
        {stat.value}
        {#if stat.delta}
          <span class="delta {stat.direction ?? "up"}">{stat.delta}</span>
        {/if}
      </span>
    </div>
  {/each}
</div>

<style>
  .strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 0;
    border: 1px dashed var(--outline-variant);
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    padding: 0.85rem 1rem;
    border-right: 1px dashed var(--outline-variant);
    animation: stat-in 240ms cubic-bezier(0.2, 0, 0, 1) both;
    animation-delay: calc(min(var(--i), 6) * 60ms);
  }

  @keyframes stat-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .stat:last-child {
    border-right: 0;
  }

  .label {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .value {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .delta {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  .delta.up {
    color: var(--positive);
  }

  .delta.down {
    color: var(--caution);
  }

  .strip.ink {
    border-color: rgb(248 248 244 / 30%);
  }

  .strip.ink .stat {
    border-right-color: rgb(248 248 244 / 30%);
  }

  .strip.ink .label {
    color: var(--on-band-variant);
  }

  .strip.ink .value {
    color: var(--on-band);
  }

  .strip.ink .delta.up {
    color: var(--accent);
  }

  .strip.ink .delta.down {
    color: var(--accent-strong);
  }

  @media (max-width: 767px) {
    .strip {
      grid-template-columns: repeat(2, 1fr);
    }

    .stat:nth-child(2n) {
      border-right: 0;
    }

    .stat:nth-child(n + 3) {
      border-top: 1px dashed var(--outline-variant);
    }
  }
</style>
