<script lang="ts">
  import ActionLink from "../atoms/ActionLink.svelte";
  import Checkbox from "../atoms/Checkbox.svelte";

  let { checked = $bindable(true) }: { checked?: boolean } = $props();
</script>

<div class="options">
  <Checkbox bind:checked>Se souvenir de ce poste</Checkbox>
  <ActionLink href="#recover">[Mot de passe oublié ?]</ActionLink>
</div>

<style>
  .options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.25rem 0 1.5rem;
    font-family: var(--font-body);
    font-size: 13px;
  }

  @media (max-width: 767px) {
    .options {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
