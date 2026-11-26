import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { PortfolioCard } from '../data/portfolioData';
import { ActiveCardIndicator } from './ActiveCardIndicator';
import { ProjectCard } from './ProjectCard';

type CardDeckProps = {
  cards: PortfolioCard[];
  activeIndex: number;
  parallaxRef: RefObject<HTMLDivElement | null>;
  onSelect: (index: number) => void;
  onOpen: (index: number, triggerEl: HTMLButtonElement | null) => void;
  onPrev: () => void;
  onNext: () => void;
  registerCardRef: (index: number, node: HTMLButtonElement | null) => void;
};

const MOBILE_BREAKPOINT = 768;

export function CardDeck({
  cards,
  activeIndex,
  parallaxRef,
  onSelect,
  onOpen,
  onPrev,
  onNext,
  registerCardRef,
}: CardDeckProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const localCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const hasMountedMobileScrollRef = useRef(false);

  const [hasFannedIn, setHasFannedIn] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);

  // Staggered entrance choreography synced to 1.4s - 2.2s opening phase (60ms stagger per card)
  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      setHasFannedIn(true);
    }, 1400);

    const endTimer = window.setTimeout(() => {
      setEntranceDone(true);
    }, 2250);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, []);

  const setCardRef = useCallback(
    (index: number) => (node: HTMLButtonElement | null) => {
      localCardRefs.current[index] = node;
      registerCardRef(index, node);
    },
    [registerCardRef],
  );

  const centerActiveCardInTrack = useCallback(
    (index: number, behavior: ScrollBehavior) => {
      const track = trackRef.current;
      const cardEl = localCardRefs.current[index];
      if (!track || !cardEl) return;

      const targetLeft =
        cardEl.offsetLeft - (track.clientWidth - cardEl.offsetWidth) / 2;

      if (behavior !== 'auto' && Math.abs(track.scrollLeft - targetLeft) < 2) {
        return;
      }

      isProgrammaticScrollRef.current = true;
      cardEl.scrollIntoView({
        behavior,
        inline: 'center',
        block: 'nearest',
      });

      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(
        () => {
          isProgrammaticScrollRef.current = false;
        },
        behavior === 'smooth' ? 480 : 80,
      );
    },
    [],
  );

  useEffect(() => {
    if (window.innerWidth >= MOBILE_BREAKPOINT) {
      hasMountedMobileScrollRef.current = false;
      return;
    }

    const behavior: ScrollBehavior = !hasMountedMobileScrollRef.current
      ? 'auto'
      : 'smooth';

    hasMountedMobileScrollRef.current = true;
    centerActiveCardInTrack(activeIndex, behavior);
  }, [activeIndex, centerActiveCardInTrack]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= MOBILE_BREAKPOINT) {
        hasMountedMobileScrollRef.current = false;
        return;
      }
      hasMountedMobileScrollRef.current = true;
      centerActiveCardInTrack(activeIndex, 'auto');
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, centerActiveCardInTrack]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number | null = null;

    const updateCenteredCard = () => {
      rafId = null;
      if (
        window.innerWidth >= MOBILE_BREAKPOINT ||
        isProgrammaticScrollRef.current
      ) {
        return;
      }

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIndex = activeIndex;
      let minDistance = Number.POSITIVE_INFINITY;

      for (let i = 0; i < localCardRefs.current.length; i += 1) {
        const cardEl = localCardRefs.current[i];
        if (!cardEl) continue;
        const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }

      if (closestIndex !== activeIndex) {
        onSelect(closestIndex);
      }
    };

    const handleScroll = () => {
      if (window.innerWidth >= MOBILE_BREAKPOINT) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateCenteredCard);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [activeIndex, onSelect]);

  const activeCard = cards[activeIndex];

  return (
    <section className="deck-stage" aria-label="Portfolio cards">
      <div ref={parallaxRef} className="deck-parallax-wrap">
        <div ref={trackRef} className="card-track" role="region" aria-label="Card deck">
          {cards.map((card, index) => (
            <ProjectCard
              key={card.id}
              card={card}
              index={index}
              total={cards.length}
              activeIndex={activeIndex}
              isStacked={!hasFannedIn}
              entranceDone={entranceDone}
              onSelect={onSelect}
              onOpen={onOpen}
              setCardRef={setCardRef}
            />
          ))}
        </div>
      </div>

      {activeCard && (
        <ActiveCardIndicator
          label={activeCard.label}
          canGoPrev={cards.length > 1}
          canGoNext={cards.length > 1}
          onPrev={onPrev}
          onNext={onNext}
        />
      )}
    </section>
  );
}
