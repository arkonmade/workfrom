"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "@/styles/component.scss";

export default function GalleryCorousel({ images }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!images?.length) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [images?.length]);

  const goToSlide = (index) => setCurrent(index);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  if (!images?.length) return null;

  return (
    <div className="gallery_corousel">
      <div className="gallery_image">
        <Image
          src={images[current]}
          alt={`Gallery image ${current + 1}`}
          width={700}
          height={400}
          style={{ objectFit: "cover", width: "100%", height: "400px" }}
          priority={current === 0}
        />
      </div>
      <button className="prev" onClick={prevSlide} aria-label="Previous image">
        {"<"}
      </button>
      <button className="next" onClick={nextSlide} aria-label="Next image">
        {">"}
      </button>
      <div className="dots" role="tablist" aria-label="Gallery navigation">
        {images.map((_, index) => (
          <span
            key={index}
            role="tab"
            aria-selected={current === index}
            aria-label={`Go to image ${index + 1}`}
            className={current === index ? "dot active" : "dot"}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
