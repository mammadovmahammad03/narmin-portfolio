"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { fragmentShader, vertexShader } from "./shaders";
import styles from "./HeroScene.module.scss";

const GRID = 118; // points per side — 13.9k total, one draw call
const SPREAD = 56; // world units across

/** Reads the live theme colors so the scene follows the light/dark toggle. */
function useThemeColors() {
  const [colors, setColors] = useState(() => ({
    base: new THREE.Color("#3a3a42"),
    accent: new THREE.Color("#4e6bff"),
  }));

  useEffect(() => {
    const read = () => {
      const s = getComputedStyle(document.documentElement);
      const accent = s.getPropertyValue("--accent").trim();
      const base = s.getPropertyValue("--muted").trim();
      if (!accent || !base) return;
      setColors({
        base: new THREE.Color(base),
        accent: new THREE.Color(accent),
      });
    };

    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return colors;
}

function PointField() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { base, accent } = useThemeColors();
  const { viewport } = useThree();
  const pointer = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const positions = useMemo(() => {
    const array = new Float32Array(GRID * GRID * 3);
    const step = SPREAD / (GRID - 1);
    let i = 0;
    for (let x = 0; x < GRID; x += 1) {
      for (let y = 0; y < GRID; y += 1) {
        array[i++] = -SPREAD / 2 + x * step;
        array[i++] = -SPREAD / 2 + y * step;
        array[i++] = 0;
      }
    }
    return array;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSize: { value: 1.6 },
      uAmplitude: { value: 1 },
      uColorBase: { value: base.clone() },
      uColorAccent: { value: accent.clone() },
      uOpacity: { value: 0 },
    }),
    // Intentionally built once; colors are pushed in the frame loop below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    const u = material.uniforms;
    u.uTime.value += delta;

    // Normalised pointer, eased so the ripple never snaps.
    target.current.set(state.pointer.x, state.pointer.y * 0.6);
    pointer.current.lerp(target.current, Math.min(delta * 2.4, 1));
    u.uPointer.value.copy(pointer.current);

    u.uColorBase.value.lerp(base, Math.min(delta * 3, 1));
    u.uColorAccent.value.lerp(accent, Math.min(delta * 3, 1));

    // Fade the field in rather than popping it on the first frame.
    u.uOpacity.value = THREE.MathUtils.damp(u.uOpacity.value, 0.85, 1.6, delta);

    // Slightly smaller dots on narrow viewports so it stays airy.
    u.uSize.value = viewport.width < 8 ? 1.2 : 1.6;
  });

  return (
    <points rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -3.2, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  // Stop rendering entirely once the hero scrolls away.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "10% 0px" },
    );
    observer.observe(el);

    const onVisibility = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={wrapper} className={styles.scene} aria-hidden="true">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 6.5, 17], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <PointField />
      </Canvas>
    </div>
  );
}
