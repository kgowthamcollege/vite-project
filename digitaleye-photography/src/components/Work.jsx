import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import workMarkup from "../../lib/markup/workMarkup";

// Shared slider behavior for the Films / Reels / Videos tracks
// (mirrors the original vidTrack / igVidTrack / ytVidTrack scripts).
function initSimpleVideoSlider({ trackId, dotsId, nextId, prevId, dotLabel }) {
  const track = document.getElementById(trackId);
  if (!track) return () => {};
  const slides = [].slice.call(track.children);
  const n = slides.length;
  if (!n) return () => {};

  const dotsWrap = dotsId ? document.getElementById(dotsId) : null;
  const vids = [].slice.call(track.querySelectorAll("video"));
  let i = 0;
  const dots = [];
  const dotHandlers = [];

  if (dotsWrap) {
    for (let k = 0; k < n; k++) {
      const b = document.createElement("button");
      b.className = "vid-dot";
      b.setAttribute("aria-label", dotLabel + " " + (k + 1));
      const handler = () => go(k);
      b.addEventListener("click", handler);
      dotsWrap.appendChild(b);
      dots.push(b);
      dotHandlers.push(handler);
    }
  }

  function render() {
    track.style.transform = "translateX(" + -i * 100 + "%)";
    dots.forEach((d, k) => d.classList.toggle("active", k === i));
    vids.forEach((v) => {
      try {
        v.pause();
      } catch (e) {}
    });
  }
  function go(x) {
    i = ((x % n) + n) % n;
    render();
  }

  const nx = nextId ? document.getElementById(nextId) : null;
  const pv = prevId ? document.getElementById(prevId) : null;
  const onNext = () => go(i + 1);
  const onPrev = () => go(i - 1);
  if (nx) nx.addEventListener("click", onNext);
  if (pv) pv.addEventListener("click", onPrev);

  let sx = null;
  const slider = track.parentNode;
  function onPointerDown(e) {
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

  render();

  return () => {
    if (nx) nx.removeEventListener("click", onNext);
    if (pv) pv.removeEventListener("click", onPrev);
    slider.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointerup", onPointerUp);
    dots.forEach((d, idx) => d.removeEventListener("click", dotHandlers[idx]));
  };
}

export default function Work() {
  useEffect(() => {
    const cleanups = [
      initSimpleVideoSlider({
        trackId: "vidTrack",
        dotsId: "vidDots",
        nextId: "vidNext",
        prevId: "vidPrev",
        dotLabel: "Film",
      }),
      initSimpleVideoSlider({
        trackId: "igVidTrack",
        dotsId: "igVidDots",
        nextId: "igVidNext",
        prevId: "igVidPrev",
        dotLabel: "Reel",
      }),
      initSimpleVideoSlider({
        trackId: "ytVidTrack",
        dotsId: "ytVidDots",
        nextId: "ytVidNext",
        prevId: "ytVidPrev",
        dotLabel: "Video",
      }),
    ];

    // ===== Instagram followers / following =====
    // Instagram does not let a plain website read these numbers directly.
    // Edit IG_STATS with real counts, or set IG_ENDPOINT to a JSON backend.
    const IG_STATS = { followers: "2.4K", following: "312" };
    const IG_ENDPOINT = "";
    const igF = document.getElementById("igFollowers");
    const igG = document.getElementById("igFollowing");
    function fmt(n) {
      if (typeof n !== "number") return n;
      if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return String(n);
    }
    function setIgStats(s) {
      if (igF && s.followers != null) igF.textContent = fmt(s.followers);
      if (igG && s.following != null) igG.textContent = fmt(s.following);
    }
    setIgStats(IG_STATS);
    if (IG_ENDPOINT) {
      fetch(IG_ENDPOINT)
        .then((r) => r.json())
        .then((d) => setIgStats({ followers: d.followers, following: d.following }))
        .catch(() => {});
    }

    // ===== YouTube subscribers =====
    const YT_SUBS = "1.2K";
    const YT_API_KEY = "";
    const YT_HANDLE = "digitaleyesphotography";
    const YT_CHANNEL_ID = "";
    const ytEl = document.getElementById("ytSubs");
    function fmtYt(n) {
      if (typeof n !== "number" || isNaN(n)) return n;
      if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return String(n);
    }
    if (ytEl) ytEl.textContent = YT_SUBS;
    if (ytEl && YT_API_KEY && (YT_CHANNEL_ID || YT_HANDLE)) {
      const q = YT_CHANNEL_ID
        ? "id=" + encodeURIComponent(YT_CHANNEL_ID)
        : "forHandle=" + encodeURIComponent(YT_HANDLE);
      fetch(
        "https://www.googleapis.com/youtube/v3/channels?part=statistics&" +
          q +
          "&key=" +
          YT_API_KEY
      )
        .then((r) => r.json())
        .then((d) => {
          const c =
            d && d.items && d.items[0] && d.items[0].statistics && d.items[0].statistics.subscriberCount;
          if (c != null) ytEl.textContent = fmtYt(parseInt(c, 10));
        })
        .catch(() => {});
    }

    return () => cleanups.forEach((fn) => fn && fn());
  }, []);

  return <HtmlBlock html={workMarkup} />;
}
