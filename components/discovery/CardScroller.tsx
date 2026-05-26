'use client';

// components/discovery/CardScroller.tsx
// No functional changes from original — logic was correct.
// CHANGES: TypeScript, named exports preserved.

import { useRef, useCallback, createContext, useContext, ReactNode } from 'react';
import { TbChevronLeft, TbChevronRight } from 'react-icons/tb';

// Scroll distance per button click in px.
// TODO: Make dynamic based on observed card width when upgrading to Phase 2 UI.
const SCROLL_PX = 340;

const ScrollContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  return (
    <ScrollContext.Provider value={scrollRef}>
      {children}
    </ScrollContext.Provider>
  );
}

export function ScrollButtons() {
  const scrollRef = useContext(ScrollContext);

  const scroll = useCallback(
    (direction: 'left' | 'right') => {
      if (!scrollRef?.current) return;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -SCROLL_PX : SCROLL_PX,
        behavior: 'smooth',
      });
    },
    [scrollRef]
  );

  return (
    <div className="scroll-buttons" role="group" aria-label="Scroll through spots">
      <button
        type="button"
        onClick={() => scroll('left')}
        aria-label="Scroll left"
        className="scroll-buttons__btn"
      >
        <TbChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => scroll('right')}
        aria-label="Scroll right"
        className="scroll-buttons__btn scroll-buttons__btn--active"
      >
        <TbChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}

export function ScrollContainer({ children }: { children: ReactNode }) {
  const scrollRef = useContext(ScrollContext);
  return (
    <div
      className="cards-list"
      ref={scrollRef}
      role="list"
      aria-label="Featured work spots"
    >
      {children}
    </div>
  );
}
