"use client";

import { Canvas } from "@react-three/fiber";
import { ArchitecturalShader } from "@/components/canvas/ArchitecturalShader";
import { Suspense } from "react";
import { Preload } from "@react-three/drei";

export default function Scene() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
                style={{ width: '100vw', height: '100vh' }}
            >
                <Suspense fallback={null}>
                    <ArchitecturalShader />
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
}
