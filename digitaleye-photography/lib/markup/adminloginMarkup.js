const adminLoginMarkup = `<div class="amodal" id="adminLogin" role="dialog" aria-modal="true" aria-label="Admin login">
  <div class="amodal-card glass">
    <button class="amodal-close" data-aclose aria-label="Close">✕</button>
    <span class="bpop-eyebrow">Studio admin</span>
    <h3>Admin login</h3>
    <p class="bpop-sub">Enter the admin password to view booking enquiries.</p>
    <div class="field"><label for="adminPass">Password</label><input id="adminPass" type="password" placeholder="Password" autocomplete="off"></div>
    <button class="btn submit" id="adminGo">Log in</button>
    <div class="amodal-err" id="adminErr">Incorrect password — please try again.</div>
  </div>
</div>`;

export default adminLoginMarkup;
