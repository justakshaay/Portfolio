import { useCallback, useEffect, useRef } from 'react';

const ECHO_SHIFT_FACTORS = [1, 1.85] as const;

/**
 * Provides smooth cursor parallax for the hero/deck and a damped
 * ±4px cursor tilt on the wireframe echo layers behind AKSHAY KUMAR.
 */
export function useCursorParallax(enabled = true) {
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const deckWrapRef = useRef<HTMLDivElement | null>(null);
  const echoTiltRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setEchoTiltRef = useCallback(
    (layerIndex: number) => (node: HTMLDivElement | null) => {
      echoTiltRefs.current[layerIndex] = node;
    },
    [],
  );

  useEffect(() => {
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyDeckAndHero = (xNorm: number, yNorm: number) => {
      if (heroWrapRef.current) {
        const hx = (xNorm * 5).toFixed(2);
        const hy = (yNorm * 5).toFixed(2);
        heroWrapRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
      }
      if (deckWrapRef.current) {
        const dx = (xNorm * -6).toFixed(2);
        const dy = (yNorm * -6).toFixed(2);
        const tilt = (xNorm * 1.1).toFixed(2);
        deckWrapRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${tilt}deg)`;
      }
    };

    const applyEchoTilt = (xNorm: number, yNorm: number) => {
      for (let i = 0; i < ECHO_SHIFT_FACTORS.length; i += 1) {
        const el = echoTiltRefs.current[i];
        if (!el) continue;
        // Max ±4px shift across echo layers so mouse gently bends the wireframe shadow
        const maxShift = i === 0 ? 2.4 : 4;
        const ex = (-xNorm * maxShift).toFixed(2);
        const ey = (-yNorm * maxShift).toFixed(2);
        el.style.transform = `translate3d(${ex}px, ${ey}px, 0)`;
      }
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      currentX = 0;
      currentY = 0;
      if (heroWrapRef.current) {
        heroWrapRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      }
      if (deckWrapRef.current) {
        deckWrapRef.current.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
      }
      for (const el of echoTiltRefs.current) {
        if (el) {
          el.style.transform = 'translate3d(0px, 0px, 0)';
        }
      }
    };

    if (!enabled) {
      reset();
      return;
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      applyDeckAndHero(currentX, currentY);

      if (
        Math.abs(targetX - currentX) > 0.002 ||
        Math.abs(targetY - currentY) > 0.002
      ) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyDeckAndHero(currentX, currentY);
        rafId = null;
      }
    };

    const kick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2));
      applyEchoTilt(targetX, targetY);
      kick();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      applyEchoTilt(0, 0);
      kick();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [enabled]);

  return { heroWrapRef, deckWrapRef, setEchoTiltRef };
}
