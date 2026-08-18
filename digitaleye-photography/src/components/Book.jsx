import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import bookMarkup from "../../lib/markup/bookMarkup";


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

export default function Book() {
  useEffect(() => {
    const send = document.getElementById("bSend");
    if (!send) return;

    function onSend() {
      const name = val("bName"),
        phone = val("bPhone"),
        type = val("bType"),
        date = val("bDate"),
        time = val("bTime"),
        loc = val("bLoc"),
        msg = val("bMsg");
      if (!name) {
        flag("bName");
        return;
      }
      if (!phone) {
        flag("bPhone");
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
      const url =
        "https://wa.me/" + STUDIO + "?text=" + encodeURIComponent(lines.join("\n"));
      if (window.DEbook)
        window.DEbook.save({ name, phone, type, date, time, loc, msg });
      const ok = document.getElementById("bOk");
      if (ok) ok.classList.add("show");
      window.open(url, "_blank");
    }

    send.addEventListener("click", onSend);
    return () => send.removeEventListener("click", onSend);
  }, []);

  return <HtmlBlock html={bookMarkup} />;
}
