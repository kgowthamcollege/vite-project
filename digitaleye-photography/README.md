# DIGITALEYE Photography — Next.js conversion

This is a faithful Next.js (App Router) conversion of the original single-file
`digitaleye-liquid-glass-light.html` site. The visual design, layout, copy and
all interactive behaviour (sliders, intro animation, booking form, admin
panel, popups, reveal-on-scroll, etc.) are preserved exactly.

## Structure

```
app/
  layout.jsx        Fonts + <head> metadata
  page.jsx           Assembles every section in original order
  globals.css        The original CSS, unchanged
components/
  Intro.jsx          Camera-click opening animation
  Stage.jsx          Background blobs + cursor spotlight + grain
  Header.jsx         Nav bar (scroll-tuck) + mobile menu sheet
  Gallery.jsx        Hero photo slider
  Work.jsx           Portfolio tiles, films/reels/videos sliders, IG/YouTube cards
  Services.jsx       Static services grid
  About.jsx          Static about section
  Blog.jsx           Static blog section
  Reviews.jsx        Reviews slider (autoplay + swipe)
  FAQ.jsx            FAQ accordion
  Book.jsx           Booking form → opens WhatsApp with prefilled message
  Location.jsx       Map embed
  Footer.jsx         Footer (auto-fills current year)
  ScrollCue.jsx       "Scroll" floating hint
  Fabs.jsx           Floating WhatsApp / Call buttons
  BookPopup.jsx      Delayed booking popup (once per session)
  AdminModals.jsx    Password-gated admin panel for viewing booking enquiries
                     (stored in localStorage, same as the original site)
  RevealObserver.jsx Global scroll-reveal animation (IntersectionObserver)
lib/markup/          Each section's original HTML, extracted verbatim as a
                     template string and injected via dangerouslySetInnerHTML.
                     This guarantees pixel-for-pixel fidelity to the source.
public/
  digitaleye-logo.png   Logo (extracted from the original base64 data URI)
  asteroic-mark.png     "Powered by asteroic" mark
```

## Why `dangerouslySetInnerHTML`?

The original file is ~1,800 lines of hand-tuned HTML/CSS. To guarantee the
converted site is pixel-identical (and avoid introducing typos while
retyping thousands of lines into JSX), each section's markup was extracted
verbatim into `lib/markup/*.js` and is injected as-is. All the *behaviour*
(sliders, forms, modals, animations) was rewritten properly as React
`useEffect` hooks with correct setup/cleanup — that part is idiomatic React,
not injected script tags.

If you'd like, a follow-up pass can convert the static sections
(Services/About/Blog/Location/etc.) into hand-written JSX for a more
"native" React feel — the dynamic sections would stay as they are since
their DOM elements need stable ids for the slider/form logic.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Notes / things you may want to edit

- **WhatsApp number**: `918754538927` — appears in `Book.jsx`, `BookPopup.jsx`,
  and the fragment markup for the floating WhatsApp button / contact rows.
- **Admin password**: `"eye"` in `AdminModals.jsx` (`PASS` constant).
- **Instagram/YouTube stats**: placeholder numbers in `Work.jsx`
  (`IG_STATS`, `YT_SUBS`) — same as the original, edit directly or wire up
  an API key as described in the comments.
- **Videos**: the film/reel/video `<video>` tags have no `src` yet — add a
  `<source src="...">` inside them in `lib/markup/workMarkup.js`.
- **Gallery photos**: currently CSS gradient placeholders (`.gs1`–`.gs6`).
  Swap in real photos by editing `lib/markup/galleryMarkup.js`.
