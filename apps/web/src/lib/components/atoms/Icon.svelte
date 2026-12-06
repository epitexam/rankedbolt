<script lang="ts">
  export type IconName =
    | "shield"
    | "shield-check"
    | "eye"
    | "eye-off"
    | "arrow-right"
    | "arrow-left"
    | "arrow-up"
    | "arrow-up-right"
    | "arrow-down"
    | "user"
    | "mail"
    | "lock"
    | "check"
    | "search"
    | "menu"
    | "filter"
    | "plus"
    | "chevrons-right"
    | "chevron-down";

  let {
    name,
    size = 14,
    class: className = "",
  }: { name: IconName; size?: number; class?: string } = $props();
</script>

<svg
  class="icon {className}"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  focusable="false"
>
  {#if name === "shield" || name === "shield-check"}
    <path
      d="M12 2.5 20 6v6.2c0 4.6-3.2 8-8 9.3-4.8-1.3-8-4.7-8-9.3V6l8-3.5Z"
      stroke="currentColor"
      stroke-width="1.6"
    />
    {#if name === "shield-check"}
      <path d="m8.5 12 2.4 2.4 4.6-4.8" stroke="currentColor" stroke-width="1.6" />
    {/if}
  {:else if name === "eye"}
    <path
      d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"
      stroke="currentColor"
      stroke-width="1.6"
    />
    <circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.6" />
  {:else if name === "eye-off"}
    <path
      d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.8 2.8M9.4 5.3A9.6 9.6 0 0 1 12 5c5 0 9 4.2 9 7 0 1.1-.5 2.3-1.4 3.4M6.3 7.4C4.3 8.8 3 10.6 3 12c0 2.8 4 7 9 7 1.2 0 2.3-.2 3.3-.6"
      stroke="currentColor"
      stroke-width="1.6"
    />
  {:else if name === "arrow-right"}
    <path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "arrow-left"}
    <path d="M19 12H6m5-5-5 5 5 5" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "arrow-up"}
    <path d="M12 19V6m-5 5 5-5 5 5" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "arrow-down"}
    <path d="M12 5v13m-5-5 5 5 5-5" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "arrow-up-right"}
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "user"}
    <circle cx="12" cy="8" r="3.6" stroke="currentColor" stroke-width="1.6" />
    <path d="M4.8 20c.6-4 3.4-6 7.2-6s6.6 2 7.2 6" stroke="currentColor" stroke-width="1.6" />
  {:else if name === "mail"}
    <rect x="3" y="5" width="18" height="14" stroke="currentColor" stroke-width="1.6" />
    <path d="m3.5 6 8.5 7 8.5-7" stroke="currentColor" stroke-width="1.6" />
  {:else if name === "lock"}
    <rect x="5" y="10" width="14" height="10" stroke="currentColor" stroke-width="1.6" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6" />
  {:else if name === "check"}
    <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "search"}
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.6" />
    <path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.6" />
  {:else if name === "menu"}
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "filter"}
    <path d="M4 5h16M7 12h10M10 19h4" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "plus"}
    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "chevrons-right"}
    <path d="m6 6 6 6-6 6M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" />
  {:else if name === "chevron-down"}
    <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" />
  {/if}
</svg>

<style>
  .icon {
    flex: none;
    pointer-events: none;
  }
</style>
