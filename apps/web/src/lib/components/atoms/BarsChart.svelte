<script lang="ts">
  let {
    items,
    max = 100,
  }: {
    items: { label: string; value: number }[];
    max?: number;
  } = $props();
</script>

<ul class="bars">
  {#each items as item (item.label)}
    <li>
      <div class="track" role="img" aria-label="{item.label} : {item.value} sur {max}">
        <div class="fill" style="height: {Math.min(100, (item.value / max) * 100)}%"></div>
      </div>
      <span class="label">{item.label}</span>
    </li>
  {/each}
</ul>

<style>
  .bars {
    display: flex;
    align-items: stretch;
    gap: 0.5rem;
    height: 120px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    min-width: 0;
  }

  .track {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: flex-end;
    border-radius: var(--radius-sm);
    background: var(--surface-low);
  }

  .fill {
    width: 100%;
    border-radius: var(--radius-sm);
    background: var(--primary);
  }

  .label {
    font-family: var(--font-body);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  @media (max-width: 767px) {
    .bars {
      height: 90px;
    }
  }
</style>
