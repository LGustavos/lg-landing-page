import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  verifySessionToken,
} from "./session-token";

const digest = (value: string) => createHash("sha256").update(value).digest();

export function isPasswordCorrect(input: string) {
  const expected = process.env.SITE_PASSWORD;
  if (!expected) return false;
  return timingSafeEqual(digest(input), digest(expected.trim()));
}

export async function hasValidSession() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function requireSession() {
  if (!(await hasValidSession())) redirect("/entrada");
}

export async function startSession() {
  const token = await createSessionToken();
  if (!token) return false;

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
    priority: "high",
  });
  return true;
}
