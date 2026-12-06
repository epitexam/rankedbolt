<script lang="ts">
  import Icon from "./Icon.svelte";

  let { label = "Sécurité" }: { label?: string } = $props();
</script>

<div class="secure" role="img" aria-label={label}>
  <Icon name="shield-check" />
</div>

<style>
  .secure {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: 1px solid var(--outline-variant);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--focus-ink);
  }

  @media (max-width: 767px) {
    .secure {
      width: 28px;
      height: 28px;
    }
  }
</style>
