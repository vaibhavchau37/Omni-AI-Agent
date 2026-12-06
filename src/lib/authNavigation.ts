export const safeReturnPath = (value: string | null, origin = window.location.origin) => {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";

  try {
    const destination = new URL(value, origin);
    if (destination.origin !== origin) return "/";
    if (destination.pathname === "/login" || destination.pathname === "/reset-password") return "/";
    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return "/";
  }
};

export const authCallbackUrl = (origin: string, returnPath: string) => {
  const callback = new URL("/login", origin);
  callback.searchParams.set("next", safeReturnPath(returnPath, origin));
  return callback.toString();
};