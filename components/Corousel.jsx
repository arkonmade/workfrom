"use client";

import { useEffect, useState } from "react";
import "@/styles/component.scss";

export default function GalleryCorousel({ images }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [images.length]);

  const goToSlide = (index) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  if (!images.length) return null;

  return (
    <div className="gallery_corousel">
      <div className="gallery_image">
        <img src={images[current]} alt={`Gallery image ${current + 1}`} />
      </div>
      <button className="prev" onClick={prevSlide} aria-label="Previous image">
        {"<"}
      </button>
      <button className="next" onClick={nextSlide} aria-label="Next image">
        {">"}
      </button>
      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
