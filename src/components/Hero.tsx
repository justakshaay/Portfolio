import type { RefObject } from 'react';
import { KineticWordmark } from './KineticWordmark';

type HeroProps = {
  motionEnabled: boolean;
  parallaxRef: RefObject<HTMLDivElement | null>;
  setEchoTiltRef: (layerIndex: number) => (node: HTMLDivElement | null) => void;
};

export function Hero({ motionEnabled, parallaxRef, setEchoTiltRef }: HeroProps) {
  return (
    <section className="hero-section" aria-label="Hero wordmark">
      <KineticWordmark
        motionEnabled={motionEnabled}
        heroParallaxRef={parallaxRef}
        setEchoTiltRef={setEchoTiltRef}
      />

      <div className="hero-subtitle-band">
        <p className="hero-subtitle">
          AI/ML DEVELOPER • INTELLIGENT SYSTEMS &amp; SOFTWARE TOOLS
        </p>
      </div>
    </section>
  );
}
