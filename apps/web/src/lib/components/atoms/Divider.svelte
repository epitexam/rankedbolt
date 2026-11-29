<script lang="ts">
  let { label = "OU" }: { label?: string } = $props();
</script>

<div class="divider"><span>{label}</span></div>

<style>
  .divider {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 1rem 0;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--on-surface-variant);
    text-transform: uppercase;
  }

  .divider::before,
  .divider::after {
    content: "";
    flex: 1;
    border-top: 1px dotted var(--outline);
  }
</style>
