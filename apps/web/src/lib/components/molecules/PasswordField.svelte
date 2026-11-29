<script lang="ts">
  import TextButton from "../atoms/TextButton.svelte";
  import FormField from "./FormField.svelte";

  let {
    id,
    label = "MOT DE PASSE SÉCURISÉ",
    value = $bindable(""),
    placeholder = "",
    autocomplete = "current-password",
    required = true,
    minlength,
    tag,
  }: {
    id: string;
    label?: string;
    value?: string;
    placeholder?: string;
    autocomplete?: "current-password" | "new-password";
    required?: boolean;
    minlength?: number;
    tag?: string;
  } = $props();

  let visible = $state(false);
</script>

<FormField
  {id}
  {label}
  {placeholder}
  icon="lock"
  type={visible ? "text" : "password"}
  {autocomplete}
  {required}
  {minlength}
  {tag}
  bind:value
>
  {#snippet action()}
    <TextButton
      icon={visible ? "eye-off" : "eye"}
      onclick={() => (visible = !visible)}
    >
      [{visible ? "MASQUER" : "AFFICHER"}]
    </TextButton>
  {/snippet}
</FormField>
