import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";
import { PUBLIC_API_URL } from "$app/env/public";

const publicPaths = new Set(["/login", "/register", "/forgot-password", "/reset-password"]);

/**
 * Every route except the public account pages requires a Better Auth session.
 * The check is delegated to the API, which owns the auth instance; this app
 * only forwards the browser's cookies and reads the result.
 */
export const handle: Handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;

  if (!publicPaths.has(pathname)) {
    let authenticated = false;

    try {
      const response = await fetch(`${PUBLIC_API_URL}/api/auth/get-session`, {
        headers: {
          cookie: event.request.headers.get("cookie") ?? "",
        },
      });

      if (response.ok) {
        const result = (await response.json()) as { session?: unknown };
        authenticated = Boolean(result.session);
      }
    } catch {
      authenticated = false;
    }

    if (!authenticated) {
      redirect(307, `/login?next=${encodeURIComponent(`${pathname}${search}`)}`);
    }
  }

  return resolve(event);
};
