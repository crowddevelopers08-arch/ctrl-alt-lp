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
    const campaignElements = document.querySelectorAll<HTMLElement>(
      '[data-pain-management] section :is(h1, h2, h3, p, img, article, form, a.pain-button, button.pain-button), [data-deaddiction] section :is(h1, h2, h3, p, img, article, form, a.deaddiction-button, button[type="submit"])'
    );

    campaignElements.forEach((element, index) => {
      if (element.hasAttribute("data-reveal")) return;
      element.dataset.reveal = "";
      element.dataset.revealDelay = String((index % 5) * 80);
    });

    const genericElements = document.querySelectorAll<HTMLElement>(
      'section :is(h1, h2, h3, p, img, article, form, button[type="submit"], a[href="#contact"])'
    );

    genericElements.forEach((el, i) => {
      if (el.hasAttribute("data-reveal")) return;
      if (el.closest("[data-pain-management]") || el.closest("[data-deaddiction]")) return;
      el.dataset.reveal = "";
      el.dataset.revealDelay = String((i % 5) * 80);
    });

    const elements = document.querySelectorAll("[data-reveal]");

    const reveal = (element: Element) => {
      const el = element as HTMLElement;
      const delay = parseInt(el.dataset.revealDelay || "0", 10);
      window.setTimeout(() => el.classList.add("revealed"), delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => {
      observer.observe(el);

      // The hero is initially visible, so reveal it immediately instead of
      // waiting for a later scroll observer callback.
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        reveal(el);
        observer.unobserve(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
