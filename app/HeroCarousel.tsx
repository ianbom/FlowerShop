"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1920&h=700&q=95",
    alt: "Fresh pastel flower bouquet from Unsplash",
  },
  {
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1920&h=700&q=95",
    alt: "Florist flower arrangement from Unsplash",
  },
  {
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1920&h=700&q=95",
    alt: "Romantic bouquet close up from Unsplash",
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setActiveIndex((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="hero-shell" aria-label="Featured flowers">
      <div className="hero">
        <div className="hero-slides" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <Image
              className={index === activeIndex ? "hero-slide active" : "hero-slide"}
              key={slide.image}
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
            />
          ))}
        </div>
        <button className="hero-arrow hero-arrow-left" type="button" aria-label="Previous slide" onClick={() => goToSlide(activeIndex - 1)}>
          <span aria-hidden="true">‹</span>
        </button>
        <button className="hero-arrow hero-arrow-right" type="button" aria-label="Next slide" onClick={() => goToSlide(activeIndex + 1)}>
          <span aria-hidden="true">›</span>
        </button>
        <div className="hero-dots" aria-label="Choose slide">
          {heroSlides.map((slide, index) => (
            <button
              className={index === activeIndex ? "active" : ""}
              type="button"
              key={slide.image}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
