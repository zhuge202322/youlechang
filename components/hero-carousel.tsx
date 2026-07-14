"use client";

import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";

const slides = [
  "/images/hero-playground.webp",
  "/images/project-dubai.webp",
  "/images/project-london.webp",
  "/images/project-orlando.webp",
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function HeroCarousel() {
  const t = useTranslations("heroCarousel");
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
      aria-label={t("ariaLabel")}
      aria-roledescription={t("roleDescription")}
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
          <Sparkles /> {t("pill")}
        </span>
        <h1>
          {t("titleLineOne")}
          <br />
          <em>{t("titleAccent")}</em>
        </h1>
        <p>{t("description")}</p>
        <div className="hero-actions">
          <Link className="button button-yellow" href="/solutions">
            {t("exploreSolutions")} <ArrowRight />
          </Link>
          <Link className="button button-glass" href="/inquiry">
            {t("startProject")}
          </Link>
        </div>
      </div>

      <div className="hero-carousel-controls">
        <button
          className="hero-arrow prev"
          type="button"
          aria-label={t("previousAria")}
          title={t("previousTitle")}
          onClick={showPreviousSlide}
        >
          <ArrowLeft aria-hidden="true" />
        </button>

        <div className="hero-dots" aria-label={t("dotsAria")}>
          {slides.map((src, index) => (
            <button
              className={`hero-dot${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={t("showSlideAria", {index: index + 1, total: slides.length})}
              aria-current={index === activeIndex ? "true" : undefined}
              title={t("slideTitle", {index: index + 1})}
              onClick={() => setActiveIndex(index)}
              key={src}
            />
          ))}
        </div>

        <button
          className="hero-arrow next"
          type="button"
          aria-label={t("nextAria")}
          title={t("nextTitle")}
          onClick={showNextSlide}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>

      <div className="hero-proof container">
        <span>
          <b>{t("proof.experienceValue")}</b> {t("proof.experienceLabel")}
        </span>
        <span>
          <b>{t("proof.supportValue")}</b> {t("proof.supportLabel")}
        </span>
        <span>
          <b>{t("proof.serviceValue")}</b> {t("proof.serviceLabel")}
        </span>
      </div>
    </section>
  );
}
