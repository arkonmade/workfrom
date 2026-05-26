'use client';

// components/spot/SpotGallery.tsx
// Replaces: components/Corousel.jsx (note: original was misspelled)
//
// FIXES:
// - BUG AC-27: Added touch/pointer swipe support
// - BUG: useEffect dependency was `images?.length` — fixed to `images`
// - BUG: Prev/Next buttons rendered literal "<" ">" text — replaced with SVG icons
// - Added keyboard navigation (ArrowLeft / ArrowRight)
// - AUTOPLAY_MS extracted as named constant (was magic number 10000)
// - Proper aria-live for screen reader announcement of current image

import { useEffect, useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { TbChevronLeft, TbChevronRight } from 'react-icons/tb';
import { ASSETS } from '@/lib/constants/assets';

const AUTOPLAY_MS = 8_000;
const SWIPE_THRESHOLD_PX = 50;

interface SpotGalleryProps {
  images: string[];
  altPrefix?: string;
}

export function SpotGallery({ images, altPrefix = 'Gallery image' }: SpotGalleryProps) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // Normalised nav helpers
  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  // Autoplay — dependency is `images` (not `images?.length`) so it resets on
  // a completely new gallery array, not on length changes mid-session
  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [images, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  // Touch / pointer swipe
  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.clientX - touchStartX.current;
    if (Math.abs(delta) > SWIPE_THRESHOLD_PX) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className="spot-gallery"
      role="region"
      aria-label="Photo gallery"
      aria-roledescription="carousel"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Current image */}
      <div
        className="spot-gallery__image"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${altPrefix} ${current + 1} of ${images.length}`}
      >
        <Image
          key={images[current]}
          src={images[current] || ASSETS.bg.placeholder}
          alt={`${altPrefix} ${current + 1} of ${images.length}`}
          width={700}
          height={400}
          style={{ objectFit: 'cover', width: '100%', height: '400px' }}
          priority={current === 0}
        />
      </div>

      {/* Controls — only render if more than 1 image */}
      {images.length > 1 && (
        <>
          <button
            className="spot-gallery__btn spot-gallery__btn--prev"
            onClick={goPrev}
            aria-label="Previous image"
            type="button"
          >
            <TbChevronLeft aria-hidden="true" />
          </button>

          <button
            className="spot-gallery__btn spot-gallery__btn--next"
            onClick={goNext}
            aria-label="Next image"
            type="button"
          >
            <TbChevronRight aria-hidden="true" />
          </button>

          {/* Dot navigation */}
          <div
            className="spot-gallery__dots"
            role="tablist"
            aria-label="Gallery navigation"
          >
            {images.map((_, index) => (
              <button
                key={index}
                role="tab"
                type="button"
                aria-selected={current === index}
                aria-label={`Go to image ${index + 1}`}
                className={`spot-gallery__dot ${current === index ? 'spot-gallery__dot--active' : ''}`}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default SpotGallery;
