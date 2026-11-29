<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import ResetPasswordForm from "#lib/components/organisms/ResetPasswordForm.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";
  import { authClient } from "#lib/auth-client.js";

  const token = page.url.searchParams.get("token");
  const linkError = page.url.searchParams.get("error");

  let busy = $state(false);
  let message = $state(
    linkError === "INVALID_TOKEN" ? "[LIEN_INVALIDE] Demandez un nouveau lien" : "",
  );
  let messageKind = $state<"info" | "error">(linkError ? "error" : "info");

  async function reset(passwords: { newPassword: string; confirm: string }) {
    message = "";

    if (passwords.newPassword !== passwords.confirm) {
      messageKind = "error";
      message = "[MISMATCH] Les mots de passe ne correspondent pas";
      return;
    }

    if (!token) {
      messageKind = "error";
      message = "[LIEN_INVALIDE] Aucun token de réinitialisation";
      return;
    }

    busy = true;
    const result = await authClient.resetPassword({
      newPassword: passwords.newPassword,
      token,
    });
    busy = false;

    if (result.error) {
      messageKind = "error";
      message = result.error.message ?? "RESET_FAILED";
      return;
    }

    messageKind = "info";
    message = "[MOT_DE_PASSE_MODIFIE] Redirection vers la connexion...";
    await goto("/login?reset=1");
  }
</script>

<svelte:head>
  <title>Réinitialisation — Ranked-Bolt</title>
  <meta name="description" content="Réinitialisation du mot de passe Ranked-Bolt" />
</svelte:head>

<AuthTemplate
  eyebrow="ESPACE RANKED-BOLT"
  title="Réinitialisation"
  subtitle="Choisissez un nouveau mot de passe pour votre compte."
>
  <ResetPasswordForm {busy} {message} {messageKind} onsubmit={reset} />
</AuthTemplate>
