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
    message = "[LINK_SENT] If the account exists, check your inbox";
  }
</script>

<svelte:head>
  <title>Forgot Password — RANKEDBOLT</title>
  <meta name="description" content="RANKEDBOLT password reset request" />
</svelte:head>

<AuthTemplate
  eyebrow="RANKEDBOLT ACCESS"
  title="Forgot Password"
  subtitle="Receive a link to reset your password."
>
  <ForgotPasswordForm {busy} {message} {messageKind} onsubmit={requestReset} />
</AuthTemplate>
