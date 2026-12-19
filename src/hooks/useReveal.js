import { useEffect } from "react";

// Fades elements marked [data-reveal] in as they enter the viewport.
// Content is visible by default. The hidden starting state only applies once `reveal-ready` is set,
// and a timer reveals everything regardless, because some in-app browsers never fire IntersectionObserver.
export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return undefined;

    const showAll = () => nodes.forEach((n) => n.classList.add("is-in"));
    if (typeof window.IntersectionObserver !== "function") {
      showAll();
      return undefined;
    }

    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((n) => io.observe(n));

    const safety = setTimeout(showAll, 3500);
    return () => {
      clearTimeout(safety);
      io.disconnect();
    };
  }, []);
}
