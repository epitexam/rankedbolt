<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import RegisterForm from "#lib/components/organisms/RegisterForm.svelte";
  import AuthTemplate from "#lib/templates/AuthTemplate.svelte";
  import { authClient } from "#lib/auth-client.js";

  let busy = $state(false);
  let message = $state("");
  let messageKind = $state<"info" | "error">("info");

  async function register(data: {
    name: string;
    email: string;
    password: string;
    confirm: string;
  }) {
    message = "";

    if (data.password !== data.confirm) {
      messageKind = "error";
      message = "[MISMATCH] Passwords do not match";
      return;
    }

    busy = true;
    const result = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      callbackURL: page.url.origin,
    });
    busy = false;

    if (result.error) {
      messageKind = "error";
      message = result.error.message ?? "REGISTER_FAILED";
      return;
    }

    messageKind = "info";
    message = "[ACCOUNT_CREATED] Redirecting to sign in...";
    await goto("/login?registered=1");
  }
</script>

<svelte:head>
  <title>Create Account — RANKEDBOLT</title>
  <meta name="description" content="RANKEDBOLT user account creation" />
</svelte:head>

<AuthTemplate
  eyebrow="RANKEDBOLT ACCESS"
  title="Create Account"
  subtitle="Create your RANKEDBOLT account."
>
  <RegisterForm
    {busy}
    {message}
    {messageKind}
    onsubmit={register}
  />
</AuthTemplate>
