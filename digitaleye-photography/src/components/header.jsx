import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import headerMarkup from "../../lib/markup/headerMarkup";
import sheetMarkup from "../../lib/markup/sheetMarkup";

export default function Header() {
  useEffect(() => {
    // header tuck on scroll
    const hd = document.getElementById("hd");
    const scue = document.getElementById("scrollCue");
    function onScroll() {
      if (window.scrollY > 30) hd.classList.add("tuck");
      else hd.classList.remove("tuck");
      if (scue) {
        if (window.scrollY > 80) scue.classList.add("hide");
        else scue.classList.remove("hide");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    // mobile sheet
    const burger = document.getElementById("burger");
    const sheet = document.getElementById("sheet");
    const sheetClose = document.getElementById("sheetClose");

    function openSheet() {
      sheet.classList.add("open");
      burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function closeSheet() {
      sheet.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    function onBurgerKeydown(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSheet();
      }
    }
    function onSheetClick(e) {
      if (e.target === sheet) closeSheet();
    }
    function onEscape(e) {
      if (e.key === "Escape") closeSheet();
    }

    burger.addEventListener("click", openSheet);
    burger.addEventListener("keydown", onBurgerKeydown);
    sheetClose.addEventListener("click", closeSheet);
    sheet.addEventListener("click", onSheetClick);
    const sheetLinks = [].slice.call(sheet.querySelectorAll("a"));
    sheetLinks.forEach((a) => a.addEventListener("click", closeSheet));
    document.addEventListener("keydown", onEscape);

    return () => {
      window.removeEventListener("scroll", onScroll);
      burger.removeEventListener("click", openSheet);
      burger.removeEventListener("keydown", onBurgerKeydown);
      sheetClose.removeEventListener("click", closeSheet);
      sheet.removeEventListener("click", onSheetClick);
      sheetLinks.forEach((a) => a.removeEventListener("click", closeSheet));
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <>
      <HtmlBlock html={headerMarkup} />
      <HtmlBlock html={sheetMarkup} />
    </>
  );
}
