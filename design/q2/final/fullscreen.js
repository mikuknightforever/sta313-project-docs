"use strict";

const mapSlide = document.querySelector(".map-slide");
const storySlide = document.querySelector(".story-slide");
const slideMotion = matchMedia("(min-width: 821px) and (prefers-reduced-motion: no-preference)");
let frame = 0;
let displayedProgress;
let lastTime;

function drawSlide(time) {
  frame = 0;
  if (!slideMotion.matches) return;
  const viewport = window.innerHeight;
  const target = Math.max(0, Math.min(1, 1 - storySlide.getBoundingClientRect().top / viewport));
  const elapsed = lastTime === undefined ? 16 : Math.min(48, time - lastTime);
  lastTime = time;
  displayedProgress ??= target;
  displayedProgress += (target - displayedProgress) * (1 - Math.exp(-elapsed / 65));
  const settled = Math.abs(target - displayedProgress) < .003;
  if (settled) {
    displayedProgress = target;
    lastTime = undefined;
  }
  const progress = displayedProgress;
  const eased = progress * progress * (3 - 2 * progress);
  storySlide.style.setProperty("--story-visibility", .18 + .82 * eased);
  storySlide.style.setProperty("--story-drift", (1 - eased) * 20 + "px");
  mapSlide.style.setProperty("--map-drift", -64 * eased + "px");
  mapSlide.style.setProperty("--map-visibility", 1 - .78 * eased);
  if (!settled) queueSlide();
}

function queueSlide() {
  if (!frame && slideMotion.matches) frame = requestAnimationFrame(drawSlide);
}

new ResizeObserver(() => {
  mapSlide.style.setProperty("--map-slide-height", mapSlide.offsetHeight + "px");
  queueSlide();
}).observe(mapSlide);
window.addEventListener("scroll", queueSlide, { passive: true });
window.addEventListener("resize", queueSlide);
slideMotion.addEventListener("change", queueSlide);
queueSlide();
