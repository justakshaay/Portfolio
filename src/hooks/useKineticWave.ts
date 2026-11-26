import { useCallback, useEffect, useRef } from 'react';

const FREQUENCY = 2.6;
const CHAR_PHASE_STEP = 0.55;
const LAYER_PHASE_OFFSETS = [0.6, 1.35] as const;
const MAX_X = 3;
const MAX_Y = 5;

/**
 * Animates individual character spans across the two hollow wireframe layers
 * with a sequential left-to-right ripple wave using requestAnimationFrame.
 */
export function useKineticWave(enabled = true) {
  const charRefs = useRef<(HTMLSpanElement | null)[][]>([[], []]);

  const setCharRef = useCallback(
    (layerIndex: number, charIndex: number) => (node: HTMLSpanElement | null) => {
      if (!charRefs.current[layerIndex]) {
        charRefs.current[layerIndex] = [];
      }
      charRefs.current[layerIndex][charIndex] = node;
    },
    [],
  );

  useEffect(() => {
    let rafId: number | null = null;
    let startTimestamp: number | null = null;
    let accumulatedMs = 0;

    const resetChars = () => {
      for (const layer of charRefs.current) {
        if (!layer) continue;
        for (const el of layer) {
          if (el) {
            el.style.transform = 'translate3d(0px, 0px, 0)';
          }
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      startTimestamp = null;
    };

    if (!enabled) {
      stopLoop();
      resetChars();
      return;
    }

    const tick = (timestamp: number) => {
      if (document.hidden) {
        stopLoop();
        return;
      }

      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }

      const t = (accumulatedMs + (timestamp - startTimestamp)) / 1000;

      for (let layerIdx = 0; layerIdx < LAYER_PHASE_OFFSETS.length; layerIdx += 1) {
        const layer = charRefs.current[layerIdx];
        if (!layer) continue;

        const layerOffset = LAYER_PHASE_OFFSETS[layerIdx];

        for (let charIdx = 0; charIdx < layer.length; charIdx += 1) {
          const el = layer[charIdx];
          if (!el) continue;

          const phase = t * FREQUENCY - charIdx * CHAR_PHASE_STEP - layerOffset;
          const y = Math.sin(phase) * MAX_Y;
          const x = Math.cos(phase * 0.85) * MAX_X;

          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (document.hidden || rafId !== null) {
        return;
      }
      startTimestamp = null;
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (startTimestamp !== null) {
          accumulatedMs += performance.now() - startTimestamp;
        }
        stopLoop();
      } else {
        startLoop();
      }
    };

    startLoop();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled]);

  return { setCharRef };
}
