import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import footerMarkup from "../../lib/markup/footerMarkup";

export default function Footer() {
  useEffect(() => {
    const yr = document.getElementById("yr");
    if (yr) yr.textContent = new Date().getFullYear();
  }, []);

  return <HtmlBlock html={footerMarkup} />;
}
