"use server";

import { isPasswordCorrect, startSession } from "@/lib/auth";

export type UnlockState = {
  status: "idle" | "error" | "success" | "unavailable";
  attempt: number;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function unlock(previous: UnlockState, formData: FormData): Promise<UnlockState> {
  const attempt = previous.attempt + 1;
  const code = String(formData.get("code") ?? "").replace(/\D/g, "").slice(0, 8);

  if (code && isPasswordCorrect(code)) {
    const started = await startSession();
    if (!started) {
      console.error("SESSION_SECRET ausente ou curto demais (mínimo de 32 caracteres).");
      return { status: "unavailable", attempt };
    }
    return { status: "success", attempt };
  }

  await wait(800);
  return { status: "error", attempt };
}
