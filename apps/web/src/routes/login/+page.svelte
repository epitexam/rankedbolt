<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import LoginForm from "#lib/components/organisms/LoginForm.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";
  import { authClient } from "#lib/auth-client.js";

  let busy = $state(false);
  let message = $state("");
  let messageKind = $state<"info" | "error">("info");

  const requestedNext = page.url.searchParams.get("next");
  const next =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/";

  if (page.url.searchParams.get("registered") === "1") {
    message = "[COMPTE_CREE] Connectez-vous pour continuer";
  }

  async function signIn(credentials: {
    email: string;
    password: string;
    rememberMe: boolean;
  }) {
    message = "";
    busy = true;
    const result = await authClient.signIn.email(credentials);
    busy = false;

    if (result.error) {
      messageKind = "error";
      message = result.error.message ?? "AUTH_FAILED";
      return;
    }

    messageKind = "info";
    message = "[SESSION_OK] Redirection en cours...";
    await goto(next);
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
    onsubmit={signIn}
  />
</AuthTemplate>
