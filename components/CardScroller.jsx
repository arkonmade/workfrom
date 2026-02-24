"use client";

import { useRef, useCallback, createContext, useContext } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";

const ScrollContext = createContext(null);

export function ScrollProvider({ children }) {
  const scrollRef = useRef(null);
  return (
    <ScrollContext.Provider value={scrollRef}>
      {children}
    </ScrollContext.Provider>
  );
}

export function ScrollButtons() {
  const scrollRef = useContext(ScrollContext);

  const scroll = useCallback(
    (direction) => {
      if (!scrollRef?.current) return;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -340 : 340,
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
        onKeyDown={(e) => e.key === "Enter" && scroll("left")}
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
        onKeyDown={(e) => e.key === "Enter" && scroll("right")}
      >
        <span>
          <TbChevronRight />
        </span>
      </li>
    </div>
  );
}

export function ScrollContainer({ children }) {
  const scrollRef = useContext(ScrollContext);
  return (
    <div className="cards_list" ref={scrollRef}>
      {children}
    </div>
  );
}
