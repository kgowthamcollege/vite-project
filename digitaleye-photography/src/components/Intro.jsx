import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import introMarkup from "../../lib/markup/introMarkup";

export default function Intro() {
  useEffect(() => {
    const intro = document.getElementById("intro");
    const flash = document.getElementById("flash");
    if (!intro || !flash) return;

    let opened = false;
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.body.classList.add("intro-lock");

    function openSite() {
      if (opened) return;
      opened = true;
      intro.classList.add("click"); // 1. shutter clicks
      setTimeout(function () {
        flash.classList.add("on"); // 2. flash fires
        setTimeout(function () {
          intro.classList.add("done"); // 3. reveal the site
          document.body.classList.remove("intro-lock");
          flash.classList.remove("on");
        }, 150);
      }, 280);
    }

    function onKeydown(e) {
      if (e.key === "Enter" || e.key === " ") openSite();
    }

    let autoTimer;
    if (reduceMotion) {
      intro.classList.add("done");
      document.body.classList.remove("intro-lock");
    } else {
      intro.addEventListener("click", openSite);
      intro.addEventListener("keydown", onKeydown);
      autoTimer = setTimeout(openSite, 1900); // auto-click after a short pause
    }

    return () => {
      intro.removeEventListener("click", openSite);
      intro.removeEventListener("keydown", onKeydown);
      if (autoTimer) clearTimeout(autoTimer);
    };
  }, []);

  return <HtmlBlock html={introMarkup} />;
}
