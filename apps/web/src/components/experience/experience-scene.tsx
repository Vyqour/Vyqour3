"use client";

import dynamic from "next/dynamic";

const ExperienceSceneCanvas = dynamic(() => import("./experience-scene-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[360px] items-center justify-center text-sm text-white/60">
      Preparing the VYQOUR 3D experience…
    </div>
  ),
});

export function ExperienceScene() {
  return <ExperienceSceneCanvas />;
}
