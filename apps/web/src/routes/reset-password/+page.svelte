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
    linkError === "INVALID_TOKEN" ? "[INVALID_LINK] Request a new link" : "",
  );
  let messageKind = $state<"info" | "error">(linkError ? "error" : "info");

  async function reset(passwords: { newPassword: string; confirm: string }) {
    message = "";

    if (passwords.newPassword !== passwords.confirm) {
      messageKind = "error";
      message = "[MISMATCH] Passwords do not match";
      return;
    }

    if (!token) {
      messageKind = "error";
      message = "[INVALID_LINK] No reset token provided";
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
    message = "[PASSWORD_UPDATED] Redirecting to sign in...";
    await goto("/login?reset=1");
  }
</script>

<svelte:head>
  <title>Reset Password — RANKEDBOLT</title>
  <meta name="description" content="RANKEDBOLT password reset" />
</svelte:head>

<AuthTemplate
  eyebrow="RANKEDBOLT ACCESS"
  title="Reset Password"
  subtitle="Choose a new password for your account."
>
  <ResetPasswordForm {busy} {message} {messageKind} onsubmit={reset} />
</AuthTemplate>
