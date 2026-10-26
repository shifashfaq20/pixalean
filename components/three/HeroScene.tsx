'use client';

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { sceneStore } from '@/lib/sceneStore';
import { PAL, Studio, useMaterials, useDust, easeOutBack, easeInOut, clamp01, loopCurve } from './shared';

type Vec3 = [number, number, number];
interface Item { geo: THREE.BufferGeometry; mat: THREE.Material; pos: Vec3; rot?: Vec3; scale?: Vec3; float: number; speed: number; spin: [number, number]; core?: boolean }

const sphere = (r: number) => new THREE.SphereGeometry(r, 48, 32);

function HeroCluster({ low, reduce }: { low: boolean; reduce: boolean }) {
  const M = useMaterials(low);
  const group = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const ptr = useRef({ x: 0, y: 0 });
  const dustGeo = useDust(low ? 140 : 360, 'shell');
  const dustMat = useMemo(() => new THREE.PointsMaterial({ color: PAL.white, size: 0.035, transparent: true, opacity: 0.85, depthWrite: false }), []);

  const items = useMemo<Item[]>(() => {
    const d = low ? 16 : 34;
    const seg = low ? 120 : 240;
    return [
      { geo: new THREE.IcosahedronGeometry(1.15, d), mat: M.wobbly(PAL.pink), pos: [0, 0, 0], float: 0.05, speed: 0.6, spin: [0.05, 0.12], core: true },
      { geo: new THREE.TubeGeometry(loopCurve(1.85, 0.42), seg, 0.07, 12, true), mat: M.glossy(PAL.blue, { roughness: 0.18 }), pos: [0, 0, 0], rot: [0.95, 0.2, -0.4], float: 0, speed: 0.5, spin: [0, 0.22], core: true },
      { geo: new THREE.TubeGeometry(loopCurve(2.15, 0.3), seg, 0.035, 10, true), mat: M.glossy(PAL.pinkSoft, { roughness: 0.25 }), pos: [0, 0, 0], rot: [-0.7, 0, 0.55], float: 0, speed: 0.5, spin: [0, -0.16], core: true },
      { geo: new THREE.TorusGeometry(0.5, 0.17, 32, 72), mat: M.glass(PAL.lilac), pos: [-1.75, 1.3, 0.6], rot: [0.6, 0.4, 0], float: 0.14, speed: 0.9, spin: [0.2, 0.3] },
      { geo: sphere(0.42), mat: M.glossy(PAL.lavender), pos: [1.8, -1.2, 0.4], float: 0.16, speed: 0.7, spin: [0, 0.15] },
      { geo: sphere(0.26), mat: M.glossy(PAL.white), pos: [-1.55, -1.35, 0.9], float: 0.12, speed: 1.1, spin: [0, 0.15] },
      { geo: sphere(0.22), mat: M.glossy(PAL.blue), pos: [2.15, 0.6, -0.6], float: 0.1, speed: 0.9, spin: [0, 0.15] },
      { geo: sphere(0.14), mat: M.glossy(PAL.lavender), pos: [-0.6, -1.85, 1.1], float: 0.1, speed: 1.3, spin: [0, 0.15] },
      { geo: sphere(0.13), mat: M.neon(), pos: [1.35, 1.55, 0.8], float: 0.12, speed: 1.4, spin: [0, 0.15] },
      { geo: sphere(1), mat: M.glossy(PAL.white), pos: [-2.15, 0.15, -0.2], rot: [0, 0, 0.5], scale: [0.2, 0.48, 0.2], float: 0.15, speed: 0.75, spin: [0, 0.4] },
    ];
  }, [M, low]);

  useEffect(() => () => {
    items.forEach((it) => { it.geo.dispose(); it.mat.dispose(); });
    dustGeo.dispose(); dustMat.dispose();
  }, [items, dustGeo, dustMat]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    M.uniforms.uTime.value = t;

    // Anchor the cluster inside the hero arch (matches --arch in globals.css)
    const { width: W, height: H } = state.viewport;
    const desk = state.size.width >= 900;
    const a = desk ? { x: 0.75, y: 0.515, w: 0.36, h: 0.79 } : { x: 0.5, y: 0.315, w: 0.84, h: 0.45 };
    const ax = ((a.x * 2 - 1) * W) / 2;
    const ay = (-(a.y * 2 - 1) * H) / 2;
    const base = Math.min(a.w * W * 1.12, a.h * H * 0.95) / 4.4;

    const e = reduce ? 0 : easeInOut(sceneStore.hero.progress);
    const intro = reduce ? 1 : sceneStore.hero.intro;
    ptr.current.x += (sceneStore.pointer.x - ptr.current.x) * 0.05;
    ptr.current.y += (sceneStore.pointer.y - ptr.current.y) * 0.05;

    // Scroll: the cluster travels to centre, grows and opens outward
    g.position.set(ax * (1 - e), ay * (1 - e), 0);
    g.scale.setScalar(base * (1 + 0.85 * e));
    g.rotation.y = (reduce ? 0 : ptr.current.x * 0.35) + e * 1.1;
    g.rotation.x = (reduce ? 0 : -ptr.current.y * 0.2) + e * 0.25;

    items.forEach((it, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const spread = it.core ? 1 : 1 + e * 0.9;
      m.position.set(it.pos[0] * spread, it.pos[1] * spread + Math.sin(t * it.speed + i * 1.3) * it.float, it.pos[2] * spread);
      if (!reduce) { m.rotation.x += it.spin[0] * dt; m.rotation.y += it.spin[1] * dt; }
      const k = Math.max(0.001, easeOutBack(clamp01((intro - i * 0.05) / 0.55)));
      const s = it.scale ?? [1, 1, 1];
      m.scale.set(s[0] * k, s[1] * k, s[2] * k);
    });
    if (dustRef.current) dustRef.current.rotation.y += dt * 0.02;
    dustMat.opacity = 0.85 * clamp01(intro * 1.4 - 0.2);
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh
          key={i}
          ref={(m) => { meshes.current[i] = m; }}
          geometry={it.geo}
          material={it.mat}
          position={it.pos}
          rotation={it.rot ?? [0, 0, 0]}
        />
      ))}
      <points ref={dustRef} geometry={dustGeo} material={dustMat} />
    </group>
  );
}

export default function HeroScene({ low, reduce, active }: { low: boolean; reduce: boolean; active: boolean }) {
  return (
    <Canvas
      flat
      dpr={[1, low ? 1.25 : 1.75]}
      gl={{ antialias: !low, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 32, position: [0, 0, 10], near: 0.1, far: 60 }}
      frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      style={{ pointerEvents: 'none' }}
    >
      <Studio />
      <HeroCluster low={low} reduce={reduce} />
    </Canvas>
  );
}
