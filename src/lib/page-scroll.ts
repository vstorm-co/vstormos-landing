type OnScroll = (scrollY: number) => void;

/** Rebuild page coordinates when the layout changes. Scrolling only compares numbers. */
export function watchPageScroll(measure: () => OnScroll) {
  let update = measure();
  const scroll = () => update(window.scrollY);
  const resize = () => {
    update = measure();
    scroll();
  };
  const observer = new ResizeObserver(resize);
  document.querySelectorAll("main > *, footer").forEach((element) => observer.observe(element));
  scroll();
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", resize);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", resize);
  };
}
