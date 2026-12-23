export function getCsrfToken(): string {
  const cookie = document.cookie
    .split("; ")
    .find((c) => c.startsWith("XSRF-TOKEN="));
  if (cookie === undefined) {
    return "";
  }
  return cookie.split("=")[1];
}
