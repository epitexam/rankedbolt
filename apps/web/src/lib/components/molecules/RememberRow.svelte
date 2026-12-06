<script lang="ts">
  import Checkbox from "../atoms/Checkbox.svelte";

  let { checked = $bindable(true) }: { checked?: boolean } = $props();
</script>

<div class="options">
  <Checkbox bind:checked>Remember this device</Checkbox>
</div>

<style>
  .options {
    margin: 0.25rem 0 1.25rem;
    font-family: var(--font-mono);
    font-size: 14px;
  }
</style>
