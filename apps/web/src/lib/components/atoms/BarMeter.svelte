<script lang="ts">
  type BarItem = {
    label: string;
    value: number;
    display?: string;
    tone?: "default" | "accent" | "high" | "caution";
  };

  let {
    items,
    max = 100,
  }: {
    items: BarItem[];
    max?: number;
  } = $props();
</script>

<ul class="meter">
  {#each items as item (item.label)}
    <li>
      <div class="row-head">
        <span class="label">{item.label}</span>
        <span class="value">{item.display ?? item.value}</span>
      </div>
      <div
        class="track"
        role="img"
        aria-label="{item.label} : {item.display ?? item.value} sur {max}"
      >
        <div
          class="fill {item.tone ?? 'default'}"
          style="width: {Math.min(100, Math.max(0, (item.value / max) * 100))}%"
        ></div>
      </div>
    </li>
  {/each}
</ul>

<style>
  .meter {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .row-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
  }

  .label {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .value {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    color: var(--on-surface);
  }

  .track {
    height: 10px;
    border: 1px solid var(--outline-variant);
    background: var(--surface-low);
  }

  .fill {
    height: 100%;
    background: var(--primary);
  }

  .fill.accent {
    background: var(--accent);
  }

  .fill.caution {
    background: var(--caution);
  }

  .fill.high {
    background: var(--error);
  }
</style>
