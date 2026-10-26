// Mutable state shared between GSAP (writer) and the React Three Fiber render
// loops (readers). Deliberately NOT React state: animation never triggers renders.
export const sceneStore = {
  hero: { progress: 0, intro: 0 },
  cta: { progress: 0 },
  pointer: { x: 0, y: 0 },
};

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      sceneStore.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStore.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}
