<script lang="ts">
  import Button from "../atoms/Button.svelte";
  import Diagnostic from "../atoms/Diagnostic.svelte";
  import Icon from "../atoms/Icon.svelte";
  import ActionLink from "../atoms/ActionLink.svelte";
  import FormField from "../molecules/FormField.svelte";
  import PasswordField from "../molecules/PasswordField.svelte";

  let {
    busy = false,
    message = "",
    messageKind = "info",
    onsubmit,
  }: {
    busy?: boolean;
    message?: string;
    messageKind?: "info" | "error";
    onsubmit: (data: {
      name: string;
      email: string;
      password: string;
      confirm: string;
    }) => Promise<void>;
  } = $props();

  let name = $state("");
  let email = $state("");
  let password = $state("");
  let confirm = $state("");

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    await onsubmit({ name, email, password, confirm });
  }
</script>

<form class="form-frame" onsubmit={submit}>
  {#if message}
    <Diagnostic {message} kind={messageKind} />
  {/if}

  <FormField
    id="name"
    label="NOM D'UTILISATEUR"
    hint="IDENTITÉ"
    placeholder="Camille Martin"
    icon="user"
    tag="ID"
    autocomplete="name"
    required
    bind:value={name}
  />

  <FormField
    id="email"
    label="EMAIL"
    hint="COMPTE"
    type="email"
    placeholder="utilisateur@ranked-bolt.io"
    icon="mail"
    tag="VALIDÉ"
    autocomplete="username"
    required
    bind:value={email}
  />

  <PasswordField
    id="password"
    tag="AES"
    autocomplete="new-password"
    placeholder="12 caractères minimum"
    minlength={8}
    bind:value={password}
  />

  <PasswordField
    id="confirm"
    label="CONFIRMER LE MOT DE PASSE"
    tag="OK"
    autocomplete="new-password"
    placeholder="Répéter le mot de passe"
    minlength={8}
    bind:value={confirm}
  />

  <Button type="submit" disabled={busy}>
    <span>{busy ? "[ENREGISTREMENT...]" : "CRÉER LE COMPTE UTILISATEUR"}</span>
    <Icon name="arrow-right" />
  </Button>

  <ActionLink href="/login" class="center" icon="arrow-left">
    [RETOUR CONNEXION]
  </ActionLink>
</form>

<style>
  .form-frame {
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
    padding: 1.5rem;
    text-align: left;
  }

  :global(.center) {
    display: flex;
    justify-content: center;
    margin-top: 1rem;
  }

  @media (max-width: 767px) {
    .form-frame {
      padding: 1rem;
    }
  }
</style>
