<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { safeNext } from "#lib/auth-redirect.js";
  import LoginForm from "#lib/components/organisms/LoginForm.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";
  import { authClient } from "#lib/auth-client.js";

  let busy = $state(false);
  let message = $state("");
  let messageKind = $state<"info" | "error">("info");
  let verificationEmail = $state("");
  let verificationPending = $state(false);
  let resendBusy = $state(false);

  const next = safeNext(page.url.searchParams.get("next"));

  if (page.url.searchParams.get("registered") === "1") {
    message = "[COMPTE_CREE] Connectez-vous pour continuer";
  }

  if (page.url.searchParams.get("reset") === "1") {
    message = "[MOT_DE_PASSE_MODIFIE] Connectez-vous pour continuer";
  }

  async function signIn(credentials: {
    email: string;
    password: string;
    rememberMe: boolean;
  }) {
    message = "";
    verificationPending = false;
    busy = true;
    const result = await authClient.signIn.email(credentials);
    busy = false;

    if (result.error) {
      const status = (result.error as { status?: number }).status;

      if (status === 403) {
        messageKind = "error";
        message = "[VERIFICATION_REQUIRED] Vérifiez votre email avant de continuer";
        verificationEmail = credentials.email;
        verificationPending = true;
        return;
      }

      messageKind = "error";
      message = result.error.message ?? "AUTH_FAILED";
      return;
    }

    messageKind = "info";
    message = "[SESSION_OK] Redirection en cours...";
    await goto(next);
  }

  async function resendVerification() {
    if (!verificationEmail || resendBusy) return;

    resendBusy = true;
    const result = await authClient.sendVerificationEmail({
      email: verificationEmail,
      callbackURL: page.url.origin,
    });
    resendBusy = false;

    if (result.error) {
      messageKind = "error";
      message = result.error.message ?? "RESEND_FAILED";
      return;
    }

    messageKind = "info";
    message = "[LIEN_ENVOYE] Consultez votre boîte mail";
  }

</script>

<svelte:head>
  <title>Connexion — Ranked-Bolt</title>
  <meta name="description" content="Terminal d'analyse compétitive Ranked-Bolt" />
</svelte:head>

<AuthTemplate
  eyebrow="ESPACE RANKED-BOLT"
  title="Connexion"
  subtitle="Accédez à votre espace RANKED-BOLT."
>
  <LoginForm
    {busy}
    {message}
    {messageKind}
    {verificationPending}
    {resendBusy}
    onsubmit={signIn}
    onresend={resendVerification}
  />
</AuthTemplate>
