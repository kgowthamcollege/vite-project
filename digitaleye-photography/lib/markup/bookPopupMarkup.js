const bookPopupMarkup = `<div class="bpop" id="bookPopup" role="dialog" aria-modal="true" aria-label="Book a session">
  <div class="bpop-card glass">
    <button class="bpop-close" id="bpClose" aria-label="Close">✕</button>
    <span class="bpop-eyebrow">Now booking</span>
    <h3>Book your session</h3>
    <p class="bpop-sub">Share a few details and we'll confirm availability — sending opens WhatsApp with everything filled in.</p>
    <div class="frow">
      <div class="field"><label for="bpName">Name</label><input id="bpName" type="text" placeholder="Your name" autocomplete="name"></div>
      <div class="field"><label for="bpPhone">Phone</label><input id="bpPhone" type="tel" placeholder="10-digit number" autocomplete="tel"></div>
    </div>
    <div class="frow">
      <div class="field"><label for="bpType">Shoot type</label>
        <select id="bpType">
          <option value="Wedding">Wedding</option>
          <option value="Birthday">Birthday</option>
          <option value="Outdoor shoot">Outdoor shoot</option>
          <option value="Cultural">Cultural</option>
          <option value="Event">Event</option>
          <option value="Other">Something else</option>
        </select></div>
      <div class="field"><label for="bpDate">Date</label><input id="bpDate" type="date"></div>
    </div>
    <div class="field"><label for="bpLoc">Shoot location</label><input id="bpLoc" type="text" placeholder="Venue or area for the shoot"></div>
    <div class="field"><label for="bpMsg">Message</label><textarea id="bpMsg" placeholder="Hours of coverage, anything else…"></textarea></div>
    <button class="btn submit" id="bpSend">Send on WhatsApp <span aria-hidden="true">→</span></button>
    <div class="bpop-ok" id="bpOk">Opening WhatsApp… if nothing happens, message +91 87545 38927 directly.</div>
    <button class="maybe" id="bpLater">Maybe later</button>
  </div>
</div>`;

export default bookPopupMarkup;
