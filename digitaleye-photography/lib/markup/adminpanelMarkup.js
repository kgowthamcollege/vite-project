const adminPanelMarkup = `<div class="amodal" id="adminPanel" role="dialog" aria-modal="true" aria-label="Booking enquiries">
  <div class="amodal-card amodal-wide glass">
    <button class="amodal-close" data-aclose aria-label="Close">✕</button>
    <div class="admin-head">
      <div><span class="bpop-eyebrow">Studio admin</span><h3>Booking enquiries</h3></div>
      <button class="admin-logout" id="adminLogout">Log out</button>
    </div>
    <div class="admin-list" id="adminList"></div>
  </div>
</div>`;

export default adminPanelMarkup;
