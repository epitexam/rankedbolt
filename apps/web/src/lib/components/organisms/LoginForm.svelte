<script lang="ts">
  import Button from "../atoms/Button.svelte";
  import Diagnostic from "../atoms/Diagnostic.svelte";
  import Icon from "../atoms/Icon.svelte";
  import ActionLink from "../atoms/ActionLink.svelte";
  import FormField from "../molecules/FormField.svelte";
  import PasswordField from "../molecules/PasswordField.svelte";
  import RememberRow from "../molecules/RememberRow.svelte";

  let {
    busy = false,
    message = "",
    messageKind = "info",
    onsubmit,
  }: {
    busy?: boolean;
    message?: string;
    messageKind?: "info" | "error";
    onsubmit: (credentials: {
      email: string;
      password: string;
      rememberMe: boolean;
    }) => Promise<void>;
  } = $props();

  let email = $state("");
  let password = $state("");
  let remember = $state(true);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    await onsubmit({ email, password, rememberMe: remember });
  }
</script>

<form class="form-frame" onsubmit={submit}>
  {#if message}
    <Diagnostic {message} kind={messageKind} />
  {/if}

  <FormField
    id="email"
    label="IDENTIFIANT OU EMAIL"
    hint="COMPTE"
    type="email"
    placeholder="utilisateur@ranked-bolt.io"
    icon="mail"
    tag="VALIDÉ"
    autocomplete="username"
    required
    bind:value={email}
  />

  <PasswordField id="password" placeholder="••••••••••••••••" bind:value={password} />

  <RememberRow bind:checked={remember} />

  <Button type="submit" disabled={busy}>
    <span>{busy ? "[AUTHENTIFICATION...]" : "SE CONNECTER AU TABLEAU DE BORD"}</span>
    <Icon name="arrow-right" />
  </Button>

  <ActionLink href="/register" class="center" icon="arrow-right">
    [CRÉER UN COMPTE]
  </ActionLink>
</form>

<style>
  .form-frame {
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
    padding: 1.75rem;
    text-align: left;
  }

  :global(.center) {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
  }

  @media (max-width: 1023px) {
    .form-frame {
      padding: 1.5rem;
    }
  }

  @media (max-width: 767px) {
    .form-frame {
      padding: 1rem;
    }
  }
</style>
