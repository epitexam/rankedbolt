<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";

  let {
    checked = $bindable(false),
    children,
  }: { checked?: boolean; children: Snippet } = $props();
</script>

<label class="remember">
  <input type="checkbox" bind:checked />
  <span class="checkbox" aria-hidden="true">
    {#if checked}<Icon name="check" size={12} />{/if}
  </span>
  <span>{@render children()}</span>
</label>

<style>
  .remember {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono);
    font-size: 14px;
    cursor: pointer;
  }

  .remember input {
    position: absolute;
    opacity: 0;
    width: 14px;
    height: 14px;
    margin: 0;
  }

  .checkbox {
    width: 14px;
    height: 14px;
    flex: none;
    display: grid;
    place-items: center;
    border: 1px solid var(--primary);
    border-radius: var(--radius-sm);
    background: var(--field);
    color: var(--on-primary);
  }

  .remember input:checked + .checkbox {
    background: var(--primary);
    color: var(--accent);
  }

  .remember input:focus-visible + .checkbox {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
</style>
