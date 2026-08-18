import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import stageMarkup from "../../lib/markup/stageMarkup";

export default function Stage() {
  useEffect(() => {
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const spot = document.getElementById("spot");
    if (reduce || !spot) return;

    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      shown = false,
      raf;

    function onPointerMove(e) {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        spot.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function loop() {
      cx += (tx - cx) * 0.15;
      cy += (ty - cy) * 0.15;
      spot.style.left = cx + "px";
      spot.style.top = cy + "px";
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }

    function onMouseLeave() {
      spot.style.opacity = "0";
      shown = false;
    }

    window.addEventListener("pointermove", onPointerMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <HtmlBlock html={stageMarkup} />;
}
