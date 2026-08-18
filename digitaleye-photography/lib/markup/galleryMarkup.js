const galleryMarkup = `  <section id="gallery" class="gallery anchor">
    <!-- GALLERY PHOTO SLIDER — large landscape (16:9) template:
         Option A (quickest): replace the gradient class (e.g. gs1) with an inline style, e.g.
           <div class="cf-img" style="background-image:url('photo1.jpg')"></div>
         Option B: delete the .cf-img div and put your photo directly, e.g.
           <img class="gal-img" src="photo1.jpg" alt="Wedding photo">
         Recommended photo size: 1600×900px (16:9) so it fills the frame cleanly.
         Either way just swap it in — the frame and slide transition stay the same. -->
    <div class="vid-slider gal-wrap">
      <div class="gal-counter"><span class="cur" id="galCur">1</span> / <span id="galTotal">6</span></div>
      <div class="vid-track" id="galTrack">
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs1"></div></div></div>
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs2"></div></div></div>
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs3"></div></div></div>
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs4"></div></div></div>
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs5"></div></div></div>
        <div class="vid-slide"><div class="vid-frame gal-frame"><div class="cf-img gs6"></div></div></div>
      </div>
    </div>
    <div class="vid-ctrl">
      <div class="vid-dots" id="galDots"></div>
    </div>
  </section>`;

export default galleryMarkup;
