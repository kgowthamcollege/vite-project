const workMarkup = `  <section id="work" class="anchor">
    <div class="sec-head reveal">
      <span class="kicker">Portfolio</span>
      <h2>Five ways we shoot</h2>
      <p class="lead">Every session is shot candid and traditional, so you get the honest moments and the ones everyone poses for. Pick a category to see the frames.</p>
    </div>
    <div class="work-grid">
      <a class="tile glass reveal" href="#book" aria-label="Wedding photography — book">
        <div class="scene s-wed"></div><div class="veil"></div>
        <div class="go">↗</div>
        <div class="meta"><div class="cat">Weddings</div><div class="cnt">Muhurtham · reception · candid</div></div>
      </a>
      <a class="tile glass reveal" href="#book" aria-label="Birthday photography — book">
        <div class="scene s-bday"></div><div class="veil"></div>
        <div class="go">↗</div>
        <div class="meta"><div class="cat">Birthdays</div><div class="cnt">First year · cake smash · family</div></div>
      </a>
      <a class="tile glass reveal" href="#book" aria-label="Outdoor shoots — book">
        <div class="scene s-out"></div><div class="veil"></div>
        <div class="go">↗</div>
        <div class="meta"><div class="cat">Outdoor shoots</div><div class="cnt">Pre-wedding · portraits · golden hour</div></div>
      </a>
      <a class="tile glass reveal" href="#book" aria-label="Cultural photography — book">
        <div class="scene s-cul"></div><div class="veil"></div>
        <div class="go">↗</div>
        <div class="meta"><div class="cat">Culturals</div><div class="cnt">Ceremonies · rituals · traditions</div></div>
      </a>
      <a class="tile glass reveal" href="#book" aria-label="Event photography — book">
        <div class="scene s-evt"></div><div class="veil"></div>
        <div class="go">↗</div>
        <div class="meta"><div class="cat">Events</div><div class="cnt">Functions · stage · coverage</div></div>
      </a>
    </div>

    <!-- FILMS: video slider. To add a real video, put a <source> inside the <video>,
         e.g. <video class="vid" controls playsinline><source src="film1.mp4" type="video/mp4"></video>
         (or set src="film1.mp4" on the <video> tag). -->
    <div class="vid-block">
      <div class="vid-block-head">
        <span class="kicker">Films</span>
        <h3 class="vid-title">Watch the motion</h3>
        <p class="vid-lead">A few of our films — swipe left or right to watch them one by one.</p>
      </div>
      <div class="vid-slider">
        <div class="vid-track" id="vidTrack">
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid0" controls preload="none" playsinline></video></div><div class="vid-cap">Film 1 · Wedding — add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid1" controls preload="none" playsinline></video></div><div class="vid-cap">Film 2 · Pre-wedding — add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid2" controls preload="none" playsinline></video></div><div class="vid-cap">Film 3 · Birthday — add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid3" controls preload="none" playsinline></video></div><div class="vid-cap">Film 4 · Event — add your video</div></div>
        </div>
      </div>
      <div class="vid-ctrl">
        <div class="vid-dots" id="vidDots"></div>
      </div>
    </div>
    <div class="ig-block reveal">
      <a class="ig-card glass" href="https://www.instagram.com/digitaleyes_photography" target="_blank" rel="noopener" aria-label="DIGITALEYES Photography on Instagram">
        <div class="ig-left">
          <div class="ig-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" stroke="none"/></svg></div>
          <div>
            <div class="ig-handle">@digitaleyes_photography</div>
            <div class="ig-sub">Follow our latest work on Instagram</div>
          </div>
        </div>
        <div class="ig-cta">Follow →</div>
      </a>
    </div>

    <div class="vid-block" style="margin-top:22px">
      <div class="vid-block-head">
        <span class="kicker">Reels</span>
        <h3 class="vid-title">Watch on Instagram</h3>
        <p class="vid-lead">Slide through to watch our reels — swipe left or right.</p>
      </div>
      <div class="vid-slider vid-slider-portrait">
        <div class="vid-track" id="igVidTrack">
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid0" controls preload="none" playsinline></video></div><div class="vid-cap">Reel 1 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid1" controls preload="none" playsinline></video></div><div class="vid-cap">Reel 2 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid2" controls preload="none" playsinline></video></div><div class="vid-cap">Reel 3 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid3" controls preload="none" playsinline></video></div><div class="vid-cap">Reel 4 · add your video</div></div>
        </div>
      </div>
      <div class="vid-ctrl">
        <div class="vid-dots" id="igVidDots"></div>
      </div>
    </div>

    <div class="yt-block reveal">
      <a class="yt-card glass" href="https://www.youtube.com/@digitaleyesphotography" target="_blank" rel="noopener" aria-label="DIGITALEYES Photography on YouTube">
        <div class="yt-left">
          <div class="yt-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.75-1.75C19.3 5.2 12 5.2 12 5.2s-7.3 0-8.85.35A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.75 1.75C4.7 18.8 12 18.8 12 18.8s7.3 0 8.85-.35A2.5 2.5 0 0 0 22.6 16.7C23 15.2 23 12 23 12zM9.8 15.3V8.7l6.1 3.3-6.1 3.3z"/></svg></div>
          <div>
            <div class="yt-handle">@digitaleyesphotography</div>
            <div class="yt-sub">Watch our films on YouTube</div>
          </div>
        </div>
        <div class="yt-cta">Subscribe →</div>
      </a>
    </div>

    <div class="vid-block reveal" style="margin-top:22px">
      <div class="vid-block-head">
        <span class="kicker">Videos</span>
        <h3 class="vid-title">Watch on YouTube</h3>
        <p class="vid-lead">Slide through to watch — swipe left or right.</p>
      </div>
      <div class="vid-slider">
        <div class="vid-track" id="ytVidTrack">
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid3" controls preload="none" playsinline></video></div><div class="vid-cap">Video 1 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid0" controls preload="none" playsinline></video></div><div class="vid-cap">Video 2 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid1" controls preload="none" playsinline></video></div><div class="vid-cap">Video 3 · add your video</div></div>
          <div class="vid-slide"><div class="vid-frame"><video class="vid gvid2" controls preload="none" playsinline></video></div><div class="vid-cap">Video 4 · add your video</div></div>
        </div>
      </div>
      <div class="vid-ctrl">
        <div class="vid-dots" id="ytVidDots"></div>
      </div>
    </div>
  </section>

  <!-- SERVICES -->`;

export default workMarkup;
