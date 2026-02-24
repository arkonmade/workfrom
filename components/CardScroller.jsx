"use client";

import { useRef, useCallback } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";

export function ScrollButtons({ scrollRef }) {
  const scroll = useCallback(
    (direction) => {
      if (!scrollRef?.current) return;
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    },
    [scrollRef]
  );

  return (
    <div className="view">
      <li
        onClick={() => scroll("left")}
        role="button"
        aria-label="Scroll left"
        tabIndex={0}
      >
        <span>
          <TbChevronLeft />
        </span>
      </li>
      <li
        className="active"
        onClick={() => scroll("right")}
        role="button"
        aria-label="Scroll right"
        tabIndex={0}
      >
        <span>
          <TbChevronRight />
        </span>
      </li>
    </div>
  );
}

export function ScrollContainer({ scrollRef, children }) {
  return (
    <div className="cards_list" ref={scrollRef}>
      {children}
    </div>
  );
}

export default function CardScroller({ children }) {
  const scrollRef = useRef(null);

  return (
    <>
      <ScrollButtons scrollRef={scrollRef} />
      <ScrollContainer scrollRef={scrollRef}>{children}</ScrollContainer>
    </>
  );
}
