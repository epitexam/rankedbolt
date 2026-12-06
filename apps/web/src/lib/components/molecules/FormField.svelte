<script lang="ts">
  import type { Snippet } from "svelte";
  import Input from "../atoms/Input.svelte";
  import MonoLabel from "../atoms/MonoLabel.svelte";

  let {
    id,
    label,
    hint,
    type = "text",
    value = $bindable(""),
    placeholder = "",
    icon,
    tag,
    autocomplete,
    required = false,
    minlength,
    action,
  }: {
    id: string;
    label: string;
    hint?: string;
    type?: "text" | "email" | "password";
    value?: string;
    placeholder?: string;
    icon?: "user" | "mail" | "lock" | "check";
    tag?: string;
    autocomplete?: "name" | "email" | "username" | "current-password" | "new-password";
    required?: boolean;
    minlength?: number;
    action?: Snippet;
  } = $props();
</script>

<div class="field">
  <div class="field-head">
    <MonoLabel for={id}>{label}</MonoLabel>
    {#if action}
      {@render action()}
    {:else if hint}
      <span class="hint">{hint}</span>
    {/if}
  </div>
  <Input
    {id}
    {type}
    {placeholder}
    {icon}
    {tag}
    {autocomplete}
    {required}
    {minlength}
    bind:value
  />
</div>

<style>
  .field {
    margin-bottom: 1rem;
  }

  .field-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .hint {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--on-surface-variant);
    text-transform: uppercase;
  }

  @media (max-width: 767px) {
    .hint {
      font-size: 12px;
    }
  }
</style>
