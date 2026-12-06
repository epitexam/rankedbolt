<script lang="ts">
  let {
    stages,
  }: {
    stages: { label: string; count: string; active?: boolean }[];
  } = $props();
</script>

<div class="flow">
  {#each stages as stage, i (stage.label)}
    {#if i > 0}
      <span class="link" aria-hidden="true"></span>
    {/if}
    <div class="stage" class:active={stage.active}>
      <span class="count">{stage.count}</span>
      <span class="label">{stage.label}</span>
    </div>
  {/each}
</div>

<style>
  .flow {
    display: flex;
    align-items: stretch;
    gap: 0;
    margin-bottom: 1rem;
  }

  .stage {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.8rem 0.9rem;
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
  }

  .stage.active {
    border: 1px solid var(--band);
    background: var(--band);
  }

  .count {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 500;
    line-height: 1;
    color: var(--on-surface);
  }

  .label {
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
  }

  .stage.active .count {
    color: var(--on-band);
  }

  .stage.active .label {
    color: var(--on-band-variant);
  }

  .link {
    flex: none;
    align-self: center;
    width: 14px;
    border-top: 1px dashed var(--outline-variant);
  }

  @media (max-width: 767px) {
    .link {
      width: 8px;
    }
  }
</style>
