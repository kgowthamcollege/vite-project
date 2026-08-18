import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import reviewsMarkup from "../../lib/markup/reviewMarkup";

export default function Reviews() {
  useEffect(() => {
    const track = document.getElementById("revTrack");
    if (!track) return;
    const slides = [].slice.call(track.children);
    const n = slides.length;
    if (!n) return;

    const dotsWrap = document.getElementById("revDots");
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0,
      timer = null;
    const dots = [];
    const dotHandlers = [];

    if (dotsWrap) {
      for (let k = 0; k < n; k++) {
        const b = document.createElement("button");
        b.className = "rev-dot";
        b.setAttribute("aria-label", "Go to review " + (k + 1));
        const handler = () => {
          go(k);
          stop();
        };
        b.addEventListener("click", handler);
        dotsWrap.appendChild(b);
        dots.push(b);
        dotHandlers.push(handler);
      }
    }

    function render() {
      track.style.transform = "translateX(" + -i * 100 + "%)";
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
    }
    function go(x) {
      i = ((x % n) + n) % n;
      render();
    }
    function start() {
      if (reduce) return;
      stop();
      timer = setInterval(() => go(i + 1), 3000);
    }
    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    const slider = track.parentNode;
    slider.addEventListener("pointerenter", stop);
    slider.addEventListener("pointerleave", start);

    let sx = null;
    function onPointerDown(e) {
      sx = e.clientX;
      stop();
    }
    function onPointerUp(e) {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) {
        if (dx < 0) go(i + 1);
        else go(i - 1);
      }
      start();
    }
    slider.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    render();
    start();

    return () => {
      stop();
      slider.removeEventListener("pointerenter", stop);
      slider.removeEventListener("pointerleave", start);
      slider.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      dots.forEach((d, idx) => d.removeEventListener("click", dotHandlers[idx]));
    };
  }, []);

  return <HtmlBlock html={reviewsMarkup} />;
}
