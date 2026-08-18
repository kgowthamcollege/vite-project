import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import faqMarkup from "../../lib/markup/faqMarkup";

export default function FAQ() {
  useEffect(() => {
    const qs = [].slice.call(document.querySelectorAll(".faq-q"));
    function handler(e) {
      const q = e.currentTarget;
      const item = q.parentNode;
      const open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
    }
    qs.forEach((q) => q.addEventListener("click", handler));
    return () => qs.forEach((q) => q.removeEventListener("click", handler));
  }, []);

  return <HtmlBlock html={faqMarkup} />;
}
