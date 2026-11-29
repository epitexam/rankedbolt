/** Accept only local absolute paths for post-login redirects. */
export function safeNext(value: string | null): string {
  if (!value?.startsWith("/") || value.startsWith("//")) {
    return "/";
  }

  // Browsers treat backslashes and control characters as path separators,
  // which can turn an apparent local path into an external URL.
  if (/\\/.test(value) || /\p{Cc}/u.test(value) || /%5c/i.test(value)) {
    return "/";
  }

  return value;
}
