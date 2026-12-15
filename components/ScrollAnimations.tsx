"use client";
import { useEffect, useLayoutEffect } from "react";

export default function ScrollAnimations() {
  useLayoutEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.history.scrollRestoration = "manual";
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Pain Management: reveal the individual titles, text, images, cards, forms and CTAs,
    // while retaining this page's existing shared reveal system.
    const painManagementElements = document.querySelectorAll<HTMLElement>(
      '[data-pain-management] section :is(h1, h2, h3, p, img, article, form, a.pain-button, button.pain-button)'
    );

    painManagementElements.forEach((element, index) => {
      if (element.hasAttribute("data-reveal")) return;
      element.dataset.reveal = "";
      element.dataset.revealDelay = String((index % 5) * 80);
    });

    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.revealDelay || "0", 10);
            setTimeout(() => el.classList.add("revealed"), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
