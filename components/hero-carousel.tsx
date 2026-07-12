"use client";

import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  "/images/hero-playground.webp",
  "/images/project-dubai.webp",
  "/images/project-london.webp",
  "/images/project-orlando.webp",
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPointerPaused, setIsPointerPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia(reducedMotionQuery).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(reducedMotionQuery);
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleMotionPreferenceChange);
    return () => mediaQuery.removeEventListener("change", handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPointerPaused || isFocusPaused) return;

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 6000);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isFocusPaused, isPointerPaused, prefersReducedMotion]);

  const showPreviousSlide = () => {
    setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    setActiveIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section
      className="hero"
      aria-label="Featured SafeFun playground projects"
      aria-roledescription="carousel"
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setIsPointerPaused(true);
      }}
      onPointerLeave={() => setIsPointerPaused(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusPaused(false);
        }
      }}
    >
      <div className="hero-slides" aria-hidden="true">
        {slides.map((src, index) => (
          <div
            className={`hero-slide${index === activeIndex ? " is-active" : ""}`}
            key={src}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={index === 0}
              quality={95}
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      <div className="hero-overlay" />
      <div className="hero-shape shape-one" />
      <div className="hero-shape shape-two" />

      <div className="hero-content container">
        <span className="hero-pill">
          <Sparkles /> We build what imagination allows
        </span>
        <h1>
          Enjoy Fun While
          <br />
          <em>Stay Safe</em>
        </h1>
        <p>
          We manufacture amusement equipment and design overall solutions for your parties and
          parks. We&apos;ll make all creative thoughts come to true.
        </p>
        <div className="hero-actions">
          <Link className="button button-yellow" href="/solutions">
            Explore Solutions <ArrowRight />
          </Link>
          <Link className="button button-glass" href="/inquiry">
            Start Your Project
          </Link>
        </div>
      </div>

      <div className="hero-carousel-controls">
        <button
          className="hero-arrow prev"
          type="button"
          aria-label="Show previous slide"
          title="Previous slide"
          onClick={showPreviousSlide}
        >
          <ArrowLeft aria-hidden="true" />
        </button>

        <div className="hero-dots" aria-label="Choose a hero slide">
          {slides.map((src, index) => (
            <button
              className={`hero-dot${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={`Show slide ${index + 1} of ${slides.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              title={`Slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              key={src}
            />
          ))}
        </div>

        <button
          className="hero-arrow next"
          type="button"
          aria-label="Show next slide"
          title="Next slide"
          onClick={showNextSlide}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>

      <div className="hero-proof container">
        <span>
          <b>20+</b> Years of Experience
        </span>
        <span>
          <b>Timely</b> Project Support
        </span>
        <span>
          <b>Professional</b> Service
        </span>
      </div>
    </section>
  );
}
