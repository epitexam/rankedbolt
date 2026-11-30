<script lang="ts">
  import { page } from "$app/state";
  import ForgotPasswordForm from "#lib/components/organisms/ForgotPasswordForm.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";
  import { authClient } from "#lib/auth-client.js";

  let busy = $state(false);
  let message = $state("");
  let messageKind = $state<"info" | "error">("info");

  async function requestReset(email: string) {
    message = "";
    busy = true;
    const result = await authClient.requestPasswordReset({
      email,
      redirectTo: `${page.url.origin}/reset-password`,
    });
    busy = false;

    if (result.error) {
      messageKind = "error";
      message = result.error.message ?? "RESET_REQUEST_FAILED";
      return;
    }

    messageKind = "info";
    message = "[LIEN_ENVOYE] Si le compte existe, consultez votre boîte mail";
  }
</script>

<svelte:head>
  <title>Mot de passe oublié — Ranked-Bolt</title>
  <meta name="description" content="Demande de réinitialisation du mot de passe Ranked-Bolt" />
</svelte:head>

<AuthTemplate
  eyebrow="ESPACE RANKED-BOLT"
  title="Mot de passe oublié"
  subtitle="Recevez un lien pour réinitialiser votre mot de passe."
>
  <ForgotPasswordForm {busy} {message} {messageKind} onsubmit={requestReset} />
</AuthTemplate>
