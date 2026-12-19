import { clamp } from "./assets";

// Scrolls to a product chapter. In pinned mode the chapters share one tall section, so the target
// is derived from the section's scroll length; in list mode (reduced motion / short screens) the
// chapter is a normal block and scrollIntoView does the job.
export function goToProduct(id) {
  const section = document.getElementById("products");
  if (!section) return;
  const chapters = Array.from(section.querySelectorAll("[data-chapter]"));
  const index = chapters.findIndex((c) => c.dataset.chapter === id);
  if (index < 0) return;

  if (section.dataset.mode === "pin") {
    const pin = section.firstElementChild;
    const total = section.offsetHeight - pin.offsetHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const y = top + clamp((index + 0.04) / chapters.length, 0, 1) * total;
    window.scrollTo({ top: y, behavior: "smooth" });
  } else {
    chapters[index].scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
