import type { RefObject } from 'react';
import { useKineticWave } from '../hooks/useKineticWave';

const WORDMARK_LINES = ['AKSHAY', 'KUMAR'] as const;
const OUTLINE_LAYERS = [0, 1] as const;

type KineticWordmarkProps = {
  motionEnabled: boolean;
  setEchoTiltRef: (layerIndex: number) => (node: HTMLDivElement | null) => void;
  heroParallaxRef: RefObject<HTMLDivElement | null>;
};

export function KineticWordmark({
  motionEnabled,
  setEchoTiltRef,
  heroParallaxRef,
}: KineticWordmarkProps) {
  const { setCharRef } = useKineticWave(motionEnabled);

  const renderWireframeLines = (layerIndex: number) => {
    let runningCharIndex = 0;

    return (
      <div className="wordmark-lines wordmark-lines--echo">
        {WORDMARK_LINES.map((line, lineIdx) => (
          <span key={line} className="wordmark-line-mask">
            <span
              className={`wordmark-line-inner wordmark-line-inner--${lineIdx}`}
            >
              <span className="wordmark-char-row">
                {Array.from(line).map((char) => {
                  const charIndex = runningCharIndex;
                  runningCharIndex += 1;

                  return (
                    <span
                      key={`${layerIndex}-${lineIdx}-${charIndex}`}
                      ref={setCharRef(layerIndex, charIndex)}
                      className="wordmark-char wordmark-char--echo"
                    >
                      <span className="wordmark-char__sizer">{char}</span>
                      <svg
                        className="wordmark-char__svg"
                        aria-hidden="true"
                      >
                        <text
                          className="wordmark-char__svg-text"
                          x="50%"
                          y="50%"
                          dominantBaseline="central"
                          textAnchor="middle"
                          fill="none"
                          stroke="rgba(17, 17, 17, 0.28)"
                          strokeWidth="1"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                        >
                          {char}
                        </text>
                      </svg>
                    </span>
                  );
                })}
              </span>
            </span>
          </span>
        ))}
      </div>
    );
  };

  return (
    <div ref={heroParallaxRef} className="hero-parallax-wrap">
      <div className="wordmark-stack">
        {OUTLINE_LAYERS.map((layerIndex) => (
          <div
            key={layerIndex}
            className={`wordmark-layer-wrap wordmark-layer-wrap--${layerIndex}`}
            aria-hidden="true"
          >
            <div ref={setEchoTiltRef(layerIndex)} className="wordmark-echo-tilt">
              {renderWireframeLines(layerIndex)}
            </div>
          </div>
        ))}

        <h1
          className="wordmark-lines wordmark-lines--solid"
          aria-label="AKSHAY KUMAR"
        >
          {WORDMARK_LINES.map((line, lineIdx) => (
            <span key={line} className="wordmark-line-mask">
              <span
                className={`wordmark-line-inner wordmark-line-inner--${lineIdx}`}
              >
                <span className="wordmark-char-row" aria-hidden="true">
                  {Array.from(line).map((char, idx) => (
                    <span key={`${lineIdx}-${idx}`} className="wordmark-char">
                      {char}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}
