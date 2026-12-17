export const SESSION_COOKIE = "surpresa_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

const encoder = new TextEncoder();

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : null;
}

function getKey(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function toBase64Url(buffer: ArrayBuffer) {
  let binary = "";
  for (const byte of new Uint8Array(buffer)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string) {
  try {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(normalized + "=".repeat((4 - (normalized.length % 4)) % 4));
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  } catch {
    return null;
  }
}

export function isSessionConfigured() {
  return getSecret() !== null;
}

export async function createSessionToken() {
  const secret = getSecret();
  if (!secret) return null;
  const payload = `v1.${Date.now() + SESSION_MAX_AGE * 1000}`;
  const signature = await crypto.subtle.sign("HMAC", await getKey(secret), encoder.encode(payload));
  return `${payload}.${toBase64Url(signature)}`;
}

export async function verifySessionToken(token: string | undefined) {
  const secret = getSecret();
  if (!secret || !token) return false;

  const [version, expiresAt, signature] = token.split(".");
  if (version !== "v1" || !expiresAt || !signature) return false;

  const expires = Number(expiresAt);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;

  const signatureBytes = fromBase64Url(signature);
  if (!signatureBytes) return false;

  return crypto.subtle.verify(
    "HMAC",
    await getKey(secret),
    signatureBytes,
    encoder.encode(`${version}.${expiresAt}`),
  );
}
