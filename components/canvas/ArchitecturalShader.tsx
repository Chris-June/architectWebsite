"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader } from "./shaders/fragmentShader";
import { vertexShader } from "./shaders/vertexShader";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ArchitecturalShader() {
    const mesh = useRef<THREE.Mesh>(null);
    const { mouse } = useThree();
    const scrollProgress = useScrollProgress();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uScroll: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uSection: { value: 0 },
            uFocusId: { value: 0 },
            uDepthCut: { value: 0.5 },
            uScanPos: { value: 0.5 },
            uSlicePlane: { value: 0.5 },
        }),
        []
    );

    useFrame((state) => {
        if (mesh.current && (mesh.current.material as THREE.ShaderMaterial).uniforms) {
            const material = mesh.current.material as THREE.ShaderMaterial;
            material.uniforms.uTime.value = state.clock.getElapsedTime();

            // Map scrollProgress to sections (0-6)
            const sectionCount = 7;
            const currentSection = Math.min(Math.floor(scrollProgress * sectionCount), sectionCount - 1);

            // Smoothly interpolate uniforms based on scroll
            material.uniforms.uScroll.value = scrollProgress;
            material.uniforms.uSection.value = THREE.MathUtils.lerp(material.uniforms.uSection.value, currentSection, 0.1);

            // Mouse tracking
            material.uniforms.uMouse.value.x += (mouse.x - material.uniforms.uMouse.value.x) * 0.05;
            material.uniforms.uMouse.value.y += (mouse.y - material.uniforms.uMouse.value.y) * 0.05;

            // Section specific dynamics
            if (currentSection === 2) { // Philosophy - Scan
                material.uniforms.uScanPos.value = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
            }
            if (currentSection === 3) { // Process - Slice
                material.uniforms.uSlicePlane.value = (scrollProgress * 7 - 3); // Map local section scroll to 0-1
            }
        }
    });

    return (
        <mesh ref={mesh} scale={[5, 5, 1]}>
            <planeGeometry args={[1, 1, 64, 64]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
                transparent={true}
            />
        </mesh>
    );
}
