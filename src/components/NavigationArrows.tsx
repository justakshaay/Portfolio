type NavigationArrowsProps = {
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export function NavigationArrows({
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: NavigationArrowsProps) {
  return (
    <>
      <button
        type="button"
        className="edge-nav-button edge-nav-button--prev"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Previous portfolio card"
      >
        <span aria-hidden="true">◀</span>
      </button>
      <button
        type="button"
        className="edge-nav-button edge-nav-button--next"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next portfolio card"
      >
        <span aria-hidden="true">▶</span>
      </button>
    </>
  );
}
