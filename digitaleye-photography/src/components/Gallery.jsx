import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import galleryMarkup from "../../lib/markup/galleryMarkup";
import marqueeMarkup from "../../lib/markup/markqueeMarkup";

export default function Gallery() {
  useEffect(() => {
    const track = document.getElementById("galTrack");
    if (!track) return;
    const slides = [].slice.call(track.children);
    const n = slides.length;
    if (!n) return;

    const dotsWrap = document.getElementById("galDots");
    const tabs = [].slice.call(document.querySelectorAll(".g-tab"));
    const curEl = document.getElementById("galCur");
    const totalEl = document.getElementById("galTotal");
    if (totalEl) totalEl.textContent = n;

    let i = 0;
    const dots = [];
    const dotClickHandlers = [];

    if (dotsWrap) {
      for (let k = 0; k < n; k++) {
        const b = document.createElement("button");
        b.className = "vid-dot";
        b.setAttribute("aria-label", "Image " + (k + 1));
        const handler = () => go(k);
        b.addEventListener("click", handler);
        dotsWrap.appendChild(b);
        dots.push(b);
        dotClickHandlers.push(handler);
      }
    }

    function render() {
      track.style.transform = "translateX(" + -i * 100 + "%)";
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
      tabs.forEach((t) =>
        t.classList.toggle("active", parseInt(t.getAttribute("data-i"), 10) === i)
      );
      if (curEl) curEl.textContent = i + 1;
    }
    function go(x) {
      i = ((x % n) + n) % n;
      render();
    }

    const nx = document.getElementById("gNext");
    const pv = document.getElementById("gPrev");
    const onNext = () => go(i + 1);
    const onPrev = () => go(i - 1);
    if (nx) nx.addEventListener("click", onNext);
    if (pv) pv.addEventListener("click", onPrev);

    const tabHandlers = tabs.map((t) => {
      const h = () => go(parseInt(t.getAttribute("data-i"), 10));
      t.addEventListener("click", h);
      return h;
    });

    let sx = null;
    const slider = track.parentNode;
    function onPointerDown(e) {
      if (e.target && e.target.closest && e.target.closest(".gal-arrow")) {
        sx = null;
        return;
      }
      sx = e.clientX;
    }
    function onPointerUp(e) {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) {
        if (dx < 0) go(i + 1);
        else go(i - 1);
      }
    }
    slider.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // auto-advance every 5s, pause while the user is interacting
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = null;
    function startAuto() {
      if (reduce) return;
      stopAuto();
      timer = setInterval(() => go(i + 1), 5000);
    }
    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }
    slider.addEventListener("pointerenter", stopAuto);
    slider.addEventListener("pointerleave", startAuto);
    slider.addEventListener("pointerdown", stopAuto);

    render();
    startAuto();

    return () => {
      stopAuto();
      if (nx) nx.removeEventListener("click", onNext);
      if (pv) pv.removeEventListener("click", onPrev);
      tabs.forEach((t, idx) => t.removeEventListener("click", tabHandlers[idx]));
      slider.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      slider.removeEventListener("pointerenter", stopAuto);
      slider.removeEventListener("pointerleave", startAuto);
      slider.removeEventListener("pointerdown", stopAuto);
      dots.forEach((d, idx) => d.removeEventListener("click", dotClickHandlers[idx]));
    };
  }, []);

  return (
    <>
      <HtmlBlock html={galleryMarkup} />
      <HtmlBlock html={marqueeMarkup} />
    </>
  );
}
