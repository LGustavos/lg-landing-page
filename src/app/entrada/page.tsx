import type { Metadata } from "next";
import { UnlockScreen } from "@/components/unlock/UnlockScreen";

export const metadata: Metadata = {
  title: "Preparei algo especial para você ♡",
};

export default function EntradaPage() {
  return <UnlockScreen />;
}
