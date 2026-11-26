import { useCallback, useRef, useState } from 'react';
import { CardDeck } from './components/CardDeck';
import { CentralPillar } from './components/CentralPillar';
import { CrosshairMarkers } from './components/CrosshairMarkers';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { NavigationArrows } from './components/NavigationArrows';
import { OrbitRing } from './components/OrbitRing';
import { ProjectDrawer } from './components/ProjectDrawer';
import { portfolioCards } from './data/portfolioData';
import { useCursorParallax } from './hooks/useCursorParallax';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';

const INITIAL_ACTIVE_INDEX = Math.max(
  0,
  portfolioCards.findIndex((card) => card.id === 'about'),
);

export function App() {
  const [activeIndex, setActiveIndex] = useState<number>(INITIAL_ACTIVE_INDEX);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [motionEnabled, setMotionEnabled] = useState<boolean>(true);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);

  const { heroWrapRef, deckWrapRef, setEchoTiltRef } =
    useCursorParallax(motionEnabled);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const registerCardRef = useCallback(
    (index: number, node: HTMLButtonElement | null) => {
      cardRefs.current[index] = node;
    },
    [],
  );

  const handleSelect = useCallback((index: number) => {
    if (index >= 0 && index < portfolioCards.length) {
      setActiveIndex(index);
    }
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + portfolioCards.length) % portfolioCards.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % portfolioCards.length);
  }, []);

  const handleOpenCard = useCallback(
    (index: number, triggerEl: HTMLButtonElement | null) => {
      returnFocusRef.current = triggerEl ?? cardRefs.current[index] ?? null;
      setActiveIndex(index);
      setIsDrawerOpen(true);
    },
    [],
  );

  const handleOpenActive = useCallback(() => {
    returnFocusRef.current = cardRefs.current[activeIndex] ?? null;
    setIsDrawerOpen(true);
  }, [activeIndex]);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    const targetToFocus =
      returnFocusRef.current ?? cardRefs.current[activeIndex] ?? null;

    window.requestAnimationFrame(() => {
      targetToFocus?.focus();
    });
  }, [activeIndex]);

  useKeyboardNavigation({
    isDrawerOpen,
    onPrev: handlePrev,
    onNext: handleNext,
    onOpenActive: handleOpenActive,
    onCloseDrawer: handleCloseDrawer,
  });

  const activeCard = portfolioCards[activeIndex] ?? null;

  return (
    <>
      <div
        className={`portfolio-viewport ${
          motionEnabled ? '' : 'portfolio-viewport--motion-off'
        }`}
        aria-hidden={isDrawerOpen || undefined}
        inert={isDrawerOpen ? true : undefined}
      >
        <CentralPillar />
        <Header />
        <CrosshairMarkers />
        <NavigationArrows
          canGoPrev={portfolioCards.length > 1}
          canGoNext={portfolioCards.length > 1}
          onPrev={handlePrev}
          onNext={handleNext}
        />
        <OrbitRing />
        <main className="portfolio-main">
          <Hero
            motionEnabled={motionEnabled}
            parallaxRef={heroWrapRef}
            setEchoTiltRef={setEchoTiltRef}
          />
          <CardDeck
            cards={portfolioCards}
            activeIndex={activeIndex}
            parallaxRef={deckWrapRef}
            onSelect={handleSelect}
            onOpen={handleOpenCard}
            onPrev={handlePrev}
            onNext={handleNext}
            registerCardRef={registerCardRef}
          />
        </main>

        <div className="utility-controls-row">
          <button
            type="button"
            className="utility-btn utility-btn--motion"
            onClick={() => setMotionEnabled((prev) => !prev)}
            aria-pressed={!motionEnabled}
            aria-label={`Toggle animations (currently ${motionEnabled ? 'on' : 'off'})`}
          >
            MOTION: {motionEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <ProjectDrawer
        card={activeCard}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />

      {showIntro && <IntroOverlay onComplete={handleIntroComplete} />}
    </>
  );
}

export default App;
