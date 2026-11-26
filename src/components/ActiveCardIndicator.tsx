type ActiveCardIndicatorProps = {
  label: string;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export function ActiveCardIndicator({
  label,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: ActiveCardIndicatorProps) {
  return (
    <div className="deck-controls-row">
      <button
        type="button"
        className="mobile-nav-arrow"
        onClick={onPrev}
        disabled={!canGoPrev}
        aria-label="Previous portfolio card"
      >
        <span aria-hidden="true">◀</span>
      </button>

      <p className="active-card-indicator" aria-live="polite">
        <span className="active-card-indicator__caret" aria-hidden="true">
          ▲
        </span>
        <span>{label}</span>
      </p>

      <button
        type="button"
        className="mobile-nav-arrow"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next portfolio card"
      >
        <span aria-hidden="true">▶</span>
      </button>
    </div>
  );
}
