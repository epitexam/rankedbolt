<script lang="ts">
  import Icon from "./Icon.svelte";

  let { label = "VIEW" }: { label?: string } = $props();
</script>

<span class="view">[{label} <Icon name="arrow-right" size={11} />]</span>

<style>
  .view {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--primary);
    white-space: nowrap;
  }
</style>
