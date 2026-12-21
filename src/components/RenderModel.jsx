"use client";
import { Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import clsx from "clsx";
import React, { Suspense } from "react";

const RenderModel = ({ children, className }) => {
  return (
    <Canvas
      className={clsx("w-screen h-screen -z-10 relative", className)}
      shadows={false}
      // Lower max DPR than 2 to cut GPU fill cost on retina screens.
      dpr={[1, 1.5]}
      // Let R3F lower resolution automatically if frames get slow.
      performance={{ min: 0.5 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>{children}</Suspense>
      {/* Same HDRI as the original preset="dawn", now served from /public
          so it loads fast and needs no remote CDN. */}
      <Environment files="/hdr/kiara_1_dawn_1k.hdr" />
    </Canvas>
  );
};

export default RenderModel;
