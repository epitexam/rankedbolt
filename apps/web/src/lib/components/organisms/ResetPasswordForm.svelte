<script lang="ts">
  import ActionLink from "../atoms/ActionLink.svelte";
  import Button from "../atoms/Button.svelte";
  import Diagnostic from "../atoms/Diagnostic.svelte";
  import Icon from "../atoms/Icon.svelte";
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
    onsubmit: (passwords: { newPassword: string; confirm: string }) => Promise<void>;
  } = $props();

  let newPassword = $state("");
  let confirm = $state("");

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    await onsubmit({ newPassword, confirm });
  }
</script>

<form class="form-frame" onsubmit={submit}>
  {#if message}
    <Diagnostic {message} kind={messageKind} />
  {/if}

  <PasswordField
    id="new-password"
    label="NOUVEAU MOT DE PASSE"
    placeholder="••••••••••••••••"
    autocomplete="new-password"
    minlength={12}
    bind:value={newPassword}
  />

  <PasswordField
    id="confirm-password"
    label="CONFIRMER LE MOT DE PASSE"
    placeholder="••••••••••••••••"
    autocomplete="new-password"
    minlength={12}
    bind:value={confirm}
  />

  <Button type="submit" disabled={busy}>
    <span>{busy ? "[MODIFICATION...]" : "[MODIFIER LE MOT DE PASSE]"}</span>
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
