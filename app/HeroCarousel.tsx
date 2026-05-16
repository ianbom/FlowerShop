"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1471899236350-e3016bf1e69e?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Fresh pastel flower bouquet from Unsplash",
  },
  {
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Florist flower arrangement from Unsplash",
  },
  {
    image: "https://images.unsplash.com/photo-1602615576820-ea14cf3e476a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Romantic bouquet close up from Unsplash",
  },
  {
    image: "https://images.unsplash.com/photo-1486944859394-ed1c44255713?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Blooming flower arrangement from Unsplash",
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
