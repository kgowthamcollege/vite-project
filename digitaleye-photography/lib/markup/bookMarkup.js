const bookMarkup = `  <section id="book" class="anchor">
    <div class="book">
      <div class="book-info glass reveal">
        <span class="kicker">Get in touch</span>
        <h2>Let's plan your shoot</h2>
        <p class="lead">Tell us the date and the kind of session, and we'll come back with availability and a quote. Sending the form opens WhatsApp with your details ready — just hit send.</p>
        <div class="contacts">
          <a class="crow" href="tel:+918754538927">
            <div class="ci">📞</div><div><div class="lb">Call</div><div class="vl">+91 87545 38927</div></div>
          </a>
          <a class="crow" href="https://wa.me/918754538927" target="_blank" rel="noopener">
            <div class="ci">💬</div><div><div class="lb">WhatsApp</div><div class="vl">+91 87545 38927</div></div>
          </a>
          <a class="crow" href="mailto:hello@digitaleye.studio">
            <div class="ci">✉️</div><div><div class="lb">Email</div><div class="vl">hello@digitaleye.studio</div></div>
          </a>
        </div>
      </div>

      <div class="form glass reveal">
        <div class="frow">
          <div class="field"><label for="bName">Your name</label><input id="bName" type="text" placeholder="Full name" autocomplete="name"></div>
          <div class="field"><label for="bPhone">Phone</label><input id="bPhone" type="tel" placeholder="10-digit number" autocomplete="tel"></div>
        </div>
        <div class="frow">
          <div class="field"><label for="bType">Shoot type</label>
            <select id="bType">
              <option value="Wedding">Wedding</option>
              <option value="Birthday">Birthday</option>
              <option value="Outdoor shoot">Outdoor shoot</option>
              <option value="Cultural">Cultural</option>
              <option value="Event">Event</option>
              <option value="Other">Something else</option>
            </select></div>
          <div class="field"><label for="bDate">Preferred date</label><input id="bDate" type="date"></div>
        </div>
        <div class="field"><label for="bTime">Preferred time</label><input id="bTime" type="time"></div>
        <div class="field full"><label for="bLoc">Shoot location</label><input id="bLoc" type="text" placeholder="Venue or area for the shoot"></div>
        <div class="field full"><label for="bMsg">Anything else?</label><textarea id="bMsg" placeholder="Guest count, hours of coverage, references…"></textarea></div>
        <button class="btn submit" id="bSend">Send on WhatsApp <span aria-hidden="true">→</span></button>
        <p class="form-note">Opens WhatsApp to +91 87545 38927 with your details filled in.</p>
        <div class="ok" id="bOk">Opening WhatsApp… if nothing happens, message us directly at +91 87545 38927.</div>
      </div>
    </div>
  </section>

  <!-- LOCATION -->`;

export default bookMarkup;
