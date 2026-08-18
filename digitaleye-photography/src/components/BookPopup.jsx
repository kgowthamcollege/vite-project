import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import bookPopupMarkup from "../../lib/markup/bookPopupMarkup";

const STUDIO = "918754538927";

function val(id) {
  const el = document.getElementById(id);
  return el ? (el.value || "").trim() : "";
}
function flag(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.focus();
  el.style.borderColor = "var(--rose)";
  el.style.boxShadow = "0 0 0 3px rgba(232,79,138,.18)";
  setTimeout(() => {
    el.style.borderColor = "";
    el.style.boxShadow = "";
  }, 1600);
}

export default function BookPopup() {
  useEffect(() => {
    const pop = document.getElementById("bookPopup");
    if (!pop) return;

    const KEY = "de_light_bookpopup";
    let opened = false;

    function openPop() {
      if (opened) return;
      try {
        if (sessionStorage.getItem(KEY)) return;
      } catch (e) {}
      opened = true;
      pop.classList.add("open");
      document.body.style.overflow = "hidden";
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {}
    }
    function closePop() {
      pop.classList.remove("open");
      document.body.style.overflow = "";
    }

    const openTimer = setTimeout(openPop, 5000);

    const x = document.getElementById("bpClose");
    const later = document.getElementById("bpLater");
    if (x) x.addEventListener("click", closePop);
    if (later) later.addEventListener("click", closePop);

    function onPopClick(e) {
      if (e.target === pop) closePop();
    }
    pop.addEventListener("click", onPopClick);

    function onEscape(e) {
      if (e.key === "Escape" && pop.classList.contains("open")) closePop();
    }
    document.addEventListener("keydown", onEscape);

    const send = document.getElementById("bpSend");
    function onSend() {
      const name = val("bpName"),
        phone = val("bpPhone"),
        type = val("bpType"),
        date = val("bpDate"),
        time = val("bpTime"),
        loc = val("bpLoc"),
        msg = val("bpMsg");
      if (!name) {
        flag("bpName");
        return;
      }
      if (!phone) {
        flag("bpPhone");
        return;
      }
      const lines = [
        "*New booking enquiry — DIGITALEYE Photography*",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "Shoot type: " + type,
        loc ? "Location: " + loc : "",
        date ? "Preferred date: " + date : "",
        time ? "Preferred time: " + time : "",
        msg ? "Notes: " + msg : "",
      ].filter(Boolean);
      if (window.DEbook)
        window.DEbook.save({ name, phone, type, date, time, loc, msg });
      const ok = document.getElementById("bpOk");
      if (ok) ok.classList.add("show");
      window.open(
        "https://wa.me/" + STUDIO + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank"
      );
    }
    if (send) send.addEventListener("click", onSend);

    return () => {
      clearTimeout(openTimer);
      if (x) x.removeEventListener("click", closePop);
      if (later) later.removeEventListener("click", closePop);
      pop.removeEventListener("click", onPopClick);
      document.removeEventListener("keydown", onEscape);
      if (send) send.removeEventListener("click", onSend);
    };
  }, []);

  return <HtmlBlock html={bookPopupMarkup} />;
}
