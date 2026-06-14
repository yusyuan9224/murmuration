"use client";

import dynamic from "next/dynamic";
import { useSeed } from "@/lib/useSeed";
import { Overlay } from "@/components/Overlay";

// WebGL is browser-only — keep three/R3F out of the static export.
const Scene = dynamic(() => import("@/components/Scene").then((m) => m.Scene), {
  ssr: false,
});

export default function Page() {
  const centers = useSeed();
  return (
    <main className="relative h-dvh w-dvw overflow-hidden bg-mm-void">
      {centers && <Scene centers={centers} />}
      <Overlay />
    </main>
  );
}
