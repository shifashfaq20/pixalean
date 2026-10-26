'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Environment, Lightformer } from '@react-three/drei';

export const PAL = {
  pink: '#E0367A', pinkSoft: '#F6B3CF', white: '#FFFFFF', blue: '#2E44E6', blueSoft: '#5B6CF0',
  lavender: '#C9B8F2', lilac: '#E8E0FA', beige: '#F3ECE2', navy: '#141A4A',
} as const;

/** Studio lighting built from Lightformers: a colourful reflection map with no network request. */
export function Studio() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={1.3} />
      <pointLight position={[-4, -2, 4]} intensity={28} color={PAL.pink} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#1E2460']} />
        <Lightformer form="rect" intensity={4} color="#ffffff" position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
        <Lightformer form="rect" intensity={2.6} color={PAL.pink} position={[-5, 0, 0]} rotation-y={Math.PI / 2} scale={[5, 7, 1]} />
        <Lightformer form="rect" intensity={2.6} color={PAL.blueSoft} position={[5, 0.5, 0]} rotation-y={-Math.PI / 2} scale={[5, 7, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 0, 5]} rotation-y={Math.PI} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color={PAL.lavender} position={[0, -1, -5]} scale={[8, 4, 1]} />
        <Lightformer form="circle" intensity={1.4} color={PAL.beige} position={[3, -5, 2]} rotation-x={-Math.PI / 2} scale={[3, 3, 1]} />
      </Environment>
    </>
  );
}

export interface Materials {
  glossy: (hex: string, extra?: THREE.MeshPhysicalMaterialParameters) => THREE.MeshPhysicalMaterial;
  wobbly: (hex: string) => THREE.MeshPhysicalMaterial;
  glass: (hex: string) => THREE.MeshPhysicalMaterial;
  neon: () => THREE.MeshStandardMaterial;
  uniforms: { uTime: { value: number }; uAmp: { value: number } };
}

/** Material factory shared by both scenes (created once per Canvas). */
export function useMaterials(low: boolean): Materials {
  return useMemo(() => {
    const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.13 } };
    const glossy = (hex: string, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
      new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.2, ...extra });
    // living "inflated" surface: a gentle vertex wobble injected into the physical shader
    const wobbly = (hex: string) => {
      const m = glossy(hex, { roughness: 0.14 });
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = uniforms.uTime;
        sh.uniforms.uAmp = uniforms.uAmp;
        sh.vertexShader = 'uniform float uTime;\nuniform float uAmp;\n' + sh.vertexShader.replace(
          '#include <begin_vertex>',
          [
            'vec3 transformed = vec3( position );',
            'float pxd = sin(position.x*2.2+uTime*0.9)*sin(position.y*2.6+uTime*1.15)*sin(position.z*2.0+uTime*0.75);',
            'transformed += normal * pxd * uAmp;',
          ].join('\n'),
        );
      };
      m.customProgramCacheKey = () => 'px-wobble';
      return m;
    };
    const glass = (hex: string) =>
      low
        ? glossy(hex, { transparent: true, opacity: 0.75, roughness: 0.08 })
        : glossy(hex, { transmission: 0.9, thickness: 0.6, ior: 1.4, roughness: 0.06, metalness: 0 });
    const neon = () => new THREE.MeshStandardMaterial({ color: PAL.pinkSoft, emissive: PAL.pinkSoft, emissiveIntensity: 0.6, roughness: 0.3 });
    return { glossy, wobbly, glass, neon, uniforms };
  }, [low]);
}

/** Floating dust: one draw call. */
export function useDust(count: number, spread: 'shell' | 'box') {
  return useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      if (spread === 'shell') {
        const r = 2.4 + Math.random() * 3.4, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
        arr[i * 3 + 1] = r * Math.cos(ph) * 0.7;
        arr[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) * 0.6;
      } else {
        arr[i * 3] = (Math.random() - 0.5) * 13;
        arr[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count, spread]);
}

export const easeOutBack = (t: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Closed wavy loop used for ribbons. */
export function loopCurve(r: number, wave: number, n = 12) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 2) * wave, Math.sin(a) * r));
  }
  return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
}
