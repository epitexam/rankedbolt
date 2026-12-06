<script lang="ts">
  import Icon from "./Icon.svelte";

  let {
    id,
    type = "text",
    value = $bindable(""),
    placeholder = "",
    autocomplete,
    required = false,
    minlength,
    icon,
    tag,
    compact = false,
  }: {
    id: string;
    type?: "text" | "email" | "password";
    value?: string;
    placeholder?: string;
    autocomplete?: "name" | "email" | "username" | "current-password" | "new-password";
    required?: boolean;
    minlength?: number;
    icon?: "user" | "mail" | "lock" | "check" | "search";
    tag?: string;
    compact?: boolean;
  } = $props();
</script>

<div class="input-wrap" class:compact>
  {#if icon}
    <Icon name={icon} size={16} class="field-icon" />
  {/if}
  <input
    {id}
    {type}
    {placeholder}
    {autocomplete}
    {required}
    {minlength}
    class:has-icon={Boolean(icon)}
    class:has-tag={Boolean(tag)}
    bind:value
  />
  {#if tag}
    <span class="input-tag">[{tag}]</span>
  {/if}
</div>

<style>
  .input-wrap {
    position: relative;
  }

  input {
    width: 100%;
    height: 42px;
    padding: 0 0.75rem;
    border: 1px solid var(--outline-variant);
    background: var(--field);
    color: var(--on-surface);
    font-family: var(--font-mono);
    font-size: 14px;
    border-radius: var(--radius-md);
  }

  input.has-icon {
    padding-left: 2.4rem;
  }

  input.has-tag {
    padding-right: 5rem;
  }

  input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 2px var(--accent);
  }

  :global(.field-icon) {
    position: absolute;
    left: 0.6rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--focus-ink);
  }

  .compact input {
    height: 32px;
    font-size: 13px;
  }

  .compact input.has-icon {
    padding-left: 2rem;
  }

  :global(.compact .field-icon) {
    width: 14px;
    height: 14px;
    left: 0.5rem;
  }

  .input-tag {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--focus-ink);
    pointer-events: none;
  }

  @media (max-width: 767px) {
    input {
      font-size: 13px;
    }

    input.has-tag {
      padding-right: 4rem;
    }

    :global(.field-icon) {
      left: 0.5rem;
    }

    .input-tag {
      right: 0.5rem;
      font-size: 11px;
    }
  }
</style>
