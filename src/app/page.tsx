import { Suspense } from "react";
import { requireSession } from "@/lib/auth";
import { content } from "@/content/config";
import { Experience } from "@/components/experience/Experience";
import { Splash } from "@/components/ui/Splash";

export default function Home() {
  return (
    <Suspense fallback={<Splash />}>
      <ProtectedExperience />
    </Suspense>
  );
}

async function ProtectedExperience() {
  await requireSession();
  return <Experience content={content} />;
}
