import { useEffect } from "react";
import HtmlBlock from "./Htmlblock";
import adminLoginMarkup from "../../lib/markup/adminloginMarkup";
import adminPanelMarkup from "../../lib/markup/adminpanelMarkup";

const BK = "de_light_bookings";
const ADM = "de_light_admin";
const PASS = "eye";

function readBk() {
  try {
    return JSON.parse(localStorage.getItem(BK) || "[]");
  } catch (e) {
    return [];
  }
}
function writeBk(a) {
  try {
    localStorage.setItem(BK, JSON.stringify(a));
  } catch (e) {}
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}
function fmtTs(ts) {
  try {
    const d = new Date(ts);
    return (
      d.toLocaleDateString() +
      " · " +
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  } catch (e) {
    return "";
  }
}

export default function AdminModals() {
  useEffect(() => {
    // expose the same global booking API the rest of the site (Book, BookPopup) uses
    window.DEbook = {
      save: function (b) {
        b.ts = Date.now();
        const a = readBk();
        a.push(b);
        writeBk(a);
      },
      get: readBk,
      remove: function (ts) {
        writeBk(readBk().filter((x) => String(x.ts) !== String(ts)));
      },
    };

    const login = document.getElementById("adminLogin");
    const panel = document.getElementById("adminPanel");
    const list = document.getElementById("adminList");

    function openM(m) {
      if (m) {
        m.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    }
    function closeM(m) {
      if (m) {
        m.classList.remove("open");
        if (!document.querySelector(".amodal.open")) document.body.style.overflow = "";
      }
    }
    function isAdmin() {
      try {
        return sessionStorage.getItem(ADM) === "1";
      } catch (e) {
        return false;
      }
    }
    function setAdmin(v) {
      try {
        v ? sessionStorage.setItem(ADM, "1") : sessionStorage.removeItem(ADM);
      } catch (e) {}
    }

    function render() {
      if (!list) return;
      const a = window.DEbook.get().slice().sort((x, y) => y.ts - x.ts);
      if (!a.length) {
        list.innerHTML =
          '<div class="admin-empty">No booking enquiries yet.<br>Enquiries sent from the booking form or the popup will show up here.</div>';
        return;
      }
      list.innerHTML = a
        .map((b) => {
          const digits = (b.phone || "").replace(/[^0-9]/g, "");
          const wa = digits ? "https://wa.me/" + (digits.length === 10 ? "91" + digits : digits) : "";
          return (
            '<div class="bk-card">' +
            '<div class="bk-top"><div class="bk-name">' +
            esc(b.name || "—") +
            '</div><div class="bk-ts">' +
            fmtTs(b.ts) +
            "</div></div>" +
            '<div class="bk-grid">' +
            '<div><span class="bk-lb">Shoot</span>' +
            esc(b.type || "—") +
            "</div>" +
            '<div><span class="bk-lb">Phone</span>' +
            esc(b.phone || "—") +
            "</div>" +
            '<div><span class="bk-lb">Date</span>' +
            esc(b.date || "—") +
            "</div>" +
            '<div><span class="bk-lb">Time</span>' +
            esc(b.time || "—") +
            "</div>" +
            '<div style="grid-column:1/-1"><span class="bk-lb">Location</span>' +
            esc(b.loc || "—") +
            "</div>" +
            "</div>" +
            (b.msg ? '<div class="bk-msg">' + esc(b.msg) + "</div>" : "") +
            '<div class="bk-actions">' +
            (wa
              ? '<a class="bk-reply" href="' + wa + '" target="_blank" rel="noopener">Reply on WhatsApp</a>'
              : "") +
            '<button class="bk-remove" data-ts="' + b.ts + '">Remove</button>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }
    function openPanel() {
      render();
      openM(panel);
    }

    const triggers = [].slice.call(document.querySelectorAll(".admin-trigger"));
    function onTriggerClick(e) {
      e.preventDefault();
      if (isAdmin()) {
        openPanel();
      } else {
        const er = document.getElementById("adminErr");
        if (er) er.classList.remove("show");
        const pin = document.getElementById("adminPass");
        if (pin) pin.value = "";
        openM(login);
        setTimeout(() => pin && pin.focus(), 60);
      }
    }
    triggers.forEach((t) => t.addEventListener("click", onTriggerClick));

    const go = document.getElementById("adminGo");
    const pass = document.getElementById("adminPass");
    const err = document.getElementById("adminErr");
    function tryLogin() {
      if (pass && pass.value === PASS) {
        setAdmin(true);
        closeM(login);
        openPanel();
      } else {
        if (err) err.classList.add("show");
        if (pass) {
          pass.focus();
          pass.select && pass.select();
        }
      }
    }
    if (go) go.addEventListener("click", tryLogin);
    function onPassKeydown(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        tryLogin();
      }
    }
    if (pass) pass.addEventListener("keydown", onPassKeydown);

    const lo = document.getElementById("adminLogout");
    function onLogout() {
      setAdmin(false);
      closeM(panel);
    }
    if (lo) lo.addEventListener("click", onLogout);

    function onListClick(e) {
      const b = e.target.closest && e.target.closest(".bk-remove");
      if (!b) return;
      window.DEbook.remove(b.getAttribute("data-ts"));
      render();
    }
    if (list) list.addEventListener("click", onListClick);

    const closeBtns = [].slice.call(document.querySelectorAll("[data-aclose]"));
    function onCloseBtnClick(btn) {
      return () => closeM(btn.closest(".amodal"));
    }
    const closeBtnHandlers = closeBtns.map((btn) => {
      const h = onCloseBtnClick(btn);
      btn.addEventListener("click", h);
      return h;
    });

    const modals = [login, panel].filter(Boolean);
    const modalClickHandlers = modals.map((m) => {
      const h = (e) => {
        if (e.target === m) closeM(m);
      };
      m.addEventListener("click", h);
      return h;
    });

    function onEscape(e) {
      if (e.key === "Escape") {
        const o = document.querySelector(".amodal.open");
        if (o) closeM(o);
      }
    }
    document.addEventListener("keydown", onEscape);

    return () => {
      triggers.forEach((t) => t.removeEventListener("click", onTriggerClick));
      if (go) go.removeEventListener("click", tryLogin);
      if (pass) pass.removeEventListener("keydown", onPassKeydown);
      if (lo) lo.removeEventListener("click", onLogout);
      if (list) list.removeEventListener("click", onListClick);
      closeBtns.forEach((btn, idx) => btn.removeEventListener("click", closeBtnHandlers[idx]));
      modals.forEach((m, idx) => m.removeEventListener("click", modalClickHandlers[idx]));
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <>
      <HtmlBlock html={adminLoginMarkup} />
      <HtmlBlock html={adminPanelMarkup} />
    </>
  );
}
