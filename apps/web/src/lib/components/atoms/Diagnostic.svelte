<script lang="ts">
  let {
    message,
    kind = "info",
  }: { message: string; kind?: "info" | "error" } = $props();
</script>

<p class="diagnostic {kind}" role="status">{message}</p>

<style>
  .diagnostic {
    margin: 0 0 1.25rem;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    background: var(--surface-container);
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 0.08em;
    text-align: left;
    text-transform: uppercase;
  }

  .error {
    border-color: var(--error);
    background: var(--error-container);
    color: var(--error-ink);
  }
</style>
