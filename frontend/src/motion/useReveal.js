import { useEffect, useRef } from "react";

export default function useReveal(path) {
  const container = useRef(null);

  useEffect(() => {
    const root = container.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

    const animations = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches || document.hidden || target.contains(document.activeElement)) continue;

        const styles = getComputedStyle(target);
        const duration = parseFloat(styles.getPropertyValue("--motion-reveal"));
        const stagger = parseFloat(styles.getPropertyValue("--motion-stagger"));
        const easing = styles.getPropertyValue("--motion-enter").trim();
        const animation = target.animate([
          { transform: "translateY(12px)", opacity: .8 },
          { transform: "translateY(0)", opacity: 1 },
        ], { duration, easing, delay: Math.min(2, Number(target.dataset.reveal) || 0) * stagger });
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -24px" });

    for (const target of root.querySelectorAll("[data-reveal]")) {
      // Content visible at mount or already scrolled past keeps its original rendering.
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }

    const stop = () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const onVisibility = () => { if (document.hidden) stop(); };
    const onPreference = () => { if (reduced.matches) stop(); };
    reduced.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      reduced.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [path]);

  return container;
}
