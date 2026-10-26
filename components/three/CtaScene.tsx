'use client';

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { sceneStore } from '@/lib/sceneStore';
import { PAL, Studio, useMaterials, useDust, easeInOut } from './shared';

type Vec3 = [number, number, number];
interface Item { geo: THREE.BufferGeometry; mat: THREE.Material; rel: Vec3; size: number; scale?: Vec3; rot?: Vec3; float: number; spin: [number, number] }

function CtaCluster({ low, reduce }: { low: boolean; reduce: boolean }) {
  const M = useMaterials(low);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const group = useRef<THREE.Group>(null);
  const dustGeo = useDust(low ? 120 : 300, 'box');
  const dustMat = useMemo(() => new THREE.PointsMaterial({ color: PAL.lilac, size: 0.03, transparent: true, opacity: 0.85, depthWrite: false }), []);
  const ptr = useRef({ x: 0, y: 0 });

  const items = useMemo<Item[]>(() => {
    const d = low ? 16 : 34;
    return [
      { geo: new THREE.IcosahedronGeometry(1, d), mat: M.wobbly(PAL.pink), rel: [-0.74, -0.58, 0], size: 1.1, float: 0.08, spin: [0.04, 0.1] },
      { geo: new THREE.TorusKnotGeometry(0.6, 0.17, low ? 120 : 220, 20), mat: M.glossy(PAL.blue, { roughness: 0.16 }), rel: [0.76, 0.5, -0.4], size: 0.95, float: 0.1, spin: [0.15, 0.25] },
      { geo: new THREE.TorusGeometry(0.55, 0.18, 32, 72), mat: M.glass(PAL.lilac), rel: [-0.7, 0.62, 0.2], size: 0.85, rot: [0.9, 0.3, 0], float: 0.12, spin: [0.25, 0.2] },
      { geo: new THREE.SphereGeometry(1, 48, 32), mat: M.glossy(PAL.lavender), rel: [0.82, -0.52, 0.3], size: 1, scale: [0.22, 0.52, 0.22], rot: [0, 0, -0.6], float: 0.14, spin: [0, 0.5] },
      { geo: new THREE.SphereGeometry(0.35, 48, 32), mat: M.glossy(PAL.lavender), rel: [0.4, -0.78, 0.5], size: 1, float: 0.12, spin: [0, 0.15] },
      { geo: new THREE.SphereGeometry(0.14, 32, 24), mat: M.neon(), rel: [-0.32, 0.8, 0.6], size: 1, float: 0.1, spin: [0, 0.15] },
      { geo: new THREE.SphereGeometry(0.2, 48, 32), mat: M.glossy(PAL.white), rel: [0.6, 0.05, -1.2], size: 1, float: 0.12, spin: [0, 0.15] },
    ];
  }, [M, low]);

  useEffect(() => () => {
    items.forEach((it) => { it.geo.dispose(); it.mat.dispose(); });
    dustGeo.dispose(); dustMat.dispose();
  }, [items, dustGeo, dustMat]);

  useFrame((state, dt) => {
    const { width: W, height: H } = state.viewport;
    const desk = state.size.width >= 900;
    const k = (H / 2 / 2.9) * (desk ? 1 : 0.75);
    const t = state.clock.elapsedTime;
    M.uniforms.uTime.value = t;
    const e = reduce ? 1 : easeInOut(sceneStore.cta.progress);
    // objects start pushed outside the frame and drift in as the doors open
    const spread = 1.45 - 0.45 * e;
    ptr.current.x += (sceneStore.pointer.x - ptr.current.x) * 0.05;
    ptr.current.y += (sceneStore.pointer.y - ptr.current.y) * 0.05;
    if (group.current && !reduce) {
      group.current.rotation.y = ptr.current.x * 0.12;
      group.current.rotation.x = -ptr.current.y * 0.08;
    }
    items.forEach((it, i) => {
      const m = meshes.current[i];
      if (!m) return;
      m.position.set(((it.rel[0] * W) / 2) * spread, ((it.rel[1] * H) / 2) * spread + Math.sin(t * 0.8 + i) * it.float, it.rel[2]);
      const s = it.scale ?? [1, 1, 1];
      m.scale.set(s[0] * k * it.size, s[1] * k * it.size, s[2] * k * it.size);
      if (!reduce) { m.rotation.x += it.spin[0] * dt; m.rotation.y += it.spin[1] * dt; }
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} ref={(m) => { meshes.current[i] = m; }} geometry={it.geo} material={it.mat} rotation={it.rot ?? [0, 0, 0]} />
      ))}
      <points geometry={dustGeo} material={dustMat} />
    </group>
  );
}

export default function CtaScene({ low, reduce, active }: { low: boolean; reduce: boolean; active: boolean }) {
  return (
    <Canvas
      flat
      dpr={[1, low ? 1.25 : 1.6]}
      gl={{ antialias: !low, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 32, position: [0, 0, 10], near: 0.1, far: 60 }}
      frameloop={reduce ? 'demand' : active ? 'always' : 'never'}
      style={{ pointerEvents: 'none' }}
    >
      <Studio />
      <CtaCluster low={low} reduce={reduce} />
    </Canvas>
  );
}
