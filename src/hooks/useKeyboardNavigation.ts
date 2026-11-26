import { useEffect } from 'react';

type UseKeyboardNavigationOptions = {
  isDrawerOpen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onOpenActive: () => void;
  onCloseDrawer: () => void;
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  return (
    tagName === 'INPUT' ||
    tagName === 'TEXTAREA' ||
    tagName === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Handles global keyboard navigation for the six-card deck and detail drawer.
 */
export function useKeyboardNavigation({
  isDrawerOpen,
  onPrev,
  onNext,
  onOpenActive,
  onCloseDrawer,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isDrawerOpen) {
        event.preventDefault();
        onCloseDrawer();
        return;
      }

      if (isEditableTarget(event.target) || isDrawerOpen) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      } else if (
        event.key === 'Enter' &&
        !(event.target instanceof HTMLButtonElement) &&
        !(event.target instanceof HTMLAnchorElement)
      ) {
        event.preventDefault();
        onOpenActive();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, onPrev, onNext, onOpenActive, onCloseDrawer]);
}
