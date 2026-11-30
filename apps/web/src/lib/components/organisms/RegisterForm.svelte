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
    minlength={12}
    bind:value={password}
  />

  <PasswordField
    id="confirm"
    label="CONFIRMER LE MOT DE PASSE"
    tag="OK"
    autocomplete="new-password"
    placeholder="Répéter le mot de passe"
    minlength={12}
    bind:value={confirm}
  />

  <Button type="submit" disabled={busy}>
    <span>{busy ? "[ENREGISTREMENT...]" : "CRÉER LE COMPTE UTILISATEUR"}</span>
    <Icon name="arrow-right" />
  </Button>

  <div class="links">
    <ActionLink href="/login" icon="arrow-left">[RETOUR À LA CONNEXION]</ActionLink>
  </div>
</form>

<style>
  .form-frame {
    border: 1px dashed var(--outline-variant);
    background: var(--surface-container);
    padding: 1.75rem;
    text-align: left;
  }

  .links {
    display: flex;
    justify-content: center;
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px dotted var(--outline-variant);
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
