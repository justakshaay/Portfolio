import { useEffect, useRef, useState } from 'react';

type IntroOverlayProps = {
  onComplete: () => void;
};

const COUNT_DURATION_MS = 960;
const WIPE_START_MS = 1000;
const UNMOUNT_MS = 1540;

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [counter, setCounter] = useState<string>('00');
  const [isWiping, setIsWiping] = useState<boolean>(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      const value = Math.round(eased * 100);

      setCounter(String(value).padStart(2, '0'));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const wipeTimer = window.setTimeout(() => {
      setIsWiping(true);
    }, WIPE_START_MS);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, UNMOUNT_MS);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`intro-curtain ${isWiping ? 'intro-curtain--wiping' : ''}`}
      aria-hidden="true"
    >
      <div className="intro-curtain__center">
        <div className="intro-curtain__meta">
          <span className="intro-curtain__label">AKSHAY KUMAR // PORTFOLIO</span>
          <span className="intro-curtain__counter">{counter}</span>
        </div>
        <div className="intro-curtain__track">
          <div ref={barRef} className="intro-curtain__bar" />
        </div>
      </div>
    </div>
  );
}
