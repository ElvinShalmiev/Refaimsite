"use strict";
const icons = {
  menu: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  external: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  arrow: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  close: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"/></svg>`,
};
const brand =
  '<span class="brand"><span class="seal"><img src="emblem.webp" alt=""></span>Refaim</span>';
// Render the page before attaching controls.
document.body.innerHTML = /* HTML */ `
  <a href="#main" class="skip">Skip to content</a>
  <header>
    <div class="shell spread">
      <a href="#home" aria-label="Refaim home">${brand}</a>
      <nav class="row" aria-label="Main"></nav>
      <button class="chip" id="toggle" aria-haspopup="dialog">
        Menu ${icons.menu}
      </button>
    </div>
  </header>
  <a id="toTop" href="#home" aria-label="Back to top" title="Back to top" hidden>
    ${icons.arrow}
  </a>
  <main id="main" tabindex="-1">
    <section id="home">
      <div class="stage">
        <img id="portrait" src="gallery/16.jpg" alt="The four members of Refaim standing among sunlit trees" fetchpriority="high">
        <canvas aria-hidden="true"></canvas>
        <div class="bill">
          <h1>REFAIM</h1>
          <p class="tagline">Between noise and mantra.</p>
          <div class="actions row">
            <a class="pill light" href="#works">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg>
              Listen now
            </a>
            <a class="watch row" href="#live">Watch live ${icons.arrow}</a>
          </div>
        </div>
      </div>
    </section>
    <section id="live">
      <div class="shell">
        <div class="sectionHead spread">
          <h2>Live</h2>
          <button class="contact pill light">
            Book a show <i>${icons.external}</i>
          </button>
        </div>
        <div id="dates"></div>
        <div class="films">
          ${band.videos
            .map(
              ({ label, title, youtube }, i) => `
       <figure>
         <div class="screen">
           <button data-film="${i}" aria-label="Watch ${title} on this page">
             <img loading="lazy" alt="">
             <span class="play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3v18l14-9z"/></svg></span>
           </button>
         </div>
         <figcaption class="spread"><span>${title} <small>${label}</small></span>
           <a href="https://www.youtube.com/watch?v=${youtube}" aria-label="Open ${title} on YouTube">YouTube ${icons.external}</a>
         </figcaption>
       </figure>`,
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="shell" id="works">
      <div class="sectionHead spread">
        <h2>Music</h2>
        <div class="toggle row" role="group" aria-label="Choose a release">
          ${band.releases
            .map(
              (record) =>
                `<button data-album="${record.id}">${record.title}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="record">
        <div class="sleeve"><img id="cover" loading="lazy" alt="" /></div>
        <div class="player">
          <div id="details" aria-live="polite"></div>
          <div id="tracks"></div>
          <button id="openBandcamp" aria-haspopup="dialog">
            Use Bandcamp player
          </button>
          <div id="streaming" class="row"></div>
        </div>
      </div>
    </section>
    <section class="shell" id="about">
      <div class="photo">
        <img
          src="gallery/22.jpg"
          loading="lazy"
          alt="Refaim beneath a citrus tree"
        />
      </div>
      <div>
        <span class="eye">Psychedelic rock · South Tel Aviv · רפאים</span>
        <h2>About</h2>
        <p id="statement">
          Refaim began in South Tel Aviv in 2022. Four musicians bring together
          <span class="muted"
            >the steady pulse of krautrock, Mediterranean rhythms and the
            winding melodies of Indian ragas.</span
          >
        </p>
        <div class="members" id="services">
          ${band.players
            .map(
              ([name, role]) =>
                `<div><strong>${name}</strong><p>${role}</p></div>`,
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="shell" id="gallery">
      <div class="spread">
        <h2>Gallery</h2>
        <span>Photography by Daniel Bear</span>
      </div>
      <div id="photos"></div>
      <button class="pill outline" id="expand" aria-controls="photos" aria-expanded="false"></button>
    </section>
    <section id="press" class="shell">
      <h2>Press &amp; Radio</h2>
      ${[
        {
          heading: "Articles",
          items: [
            ["Olam Ha Tal EP stream", "Prog Rock Journal", "29 Nov 2026", "https://progrockjournal.com/news-refaim-unveil-official-full-stream-for-new-four-track-ep-olam-ha-tal/"],
            ["Slice of Gathering &amp; Iboga", "Izraelinfo", "12 Jun 2026", "https://izraelinfo.com/2026/06/12/heti-klipzur-izraeli-koncertajanlo-meridiano-asaf-avidan-ipo/"],
            ["Live in Munich", "Kulturforum", "14 Nov 2025", "https://gerhardemmerkunst.wordpress.com/2025/11/14/refaim-schmierestehen-stattpark-olga-munchen-2025-11-13/"],
            ["Sivuv premiere &amp; debut album Heut", "It’s Psychedelic Baby Magazine", "Apr 2025", "https://www.psychedelicbabymag.com/2025/04/sivuv-by-refaim-new-album-heut.html"],
          ],
        },
        {
          heading: "Radio broadcasts",
          items: [
            ["Such a Weird Memory", "KZradio", "21 Nov 2026", "https://www.kzradio.net/shows/asaf-kaplan-show/70466"],
            ["Mental Skull", "KZradio", "26 Oct 2026", "https://www.kzradio.net/shows/migdalor/70159"],
            ["Blue Velvet · <bdi lang='he'>באולפן עם רפאים</bdi>", "KZradio", "3 Mar 2026", "https://www.kzradio.net/shows/blue-velvet/67988"],
            ["Shaking Dust from Indienegev", "KZradio", "17 Nov 2025", "https://www.kzradio.net/shows/or-bazaviot/66802", "https://kzradio.podbean.com/e/uri-zer-aviv-shaking-dust-from-indienegev-17-11-25/"],
          ],
        },
      ].map(({ heading, items }) => `
        <div class="coverage">
          <h3>${heading}</h3>
          <ul>
            ${items.map(([title, source, date, url, replay]) => `
              <li>
                <a class="spread" href="${url}" target="_blank" rel="noopener noreferrer">
                  <span><strong>${title}</strong>${source} · ${date}</span>
                  ${icons.external}
                </a>
                ${replay ? `<a class="replay" href="${replay}" target="_blank" rel="noopener noreferrer">Listen on Podbean ${icons.external}</a>` : ""}
              </li>
            `).join("")}
          </ul>
        </div>
      `).join("")}
    </section>
  </main>
  <footer>
    <div class="shell">
      <div class="spread cta">
        <h2>Bring Refaim to your stage.</h2>
        <button class="pill light contact">
          Booking inquiry
          <i>${icons.external}</i>
        </button>
      </div>
      <div class="legal spread">
        <span>© 2026 Refaim</span>
        <div class="channels row">
          <a href="${band.instagram}">Instagram</a>
          <a href="${band.bandcamp}">Bandcamp</a>
          <a href="https://www.youtube.com/watch?v=${band.videos[0].youtube}">YouTube</a>
          <a href="${band.links}">Streaming platforms</a>
          <a href="mailto:${band.email}">${band.email}</a>
        </div>
      </div>
    </div>
  </footer>
  <dialog id="viewer" aria-label="Refaim photography by Daniel Bear" data-lenis-prevent>
    <div class="spread">
      <span aria-live="polite" id="position"></span>
      <button class="close chip">${icons.close} Close</button>
    </div>
    <img alt="" />
    <div class="spread">
      <button id="previous" aria-label="Previous photo">${icons.arrow}</button>
      <span>© Daniel Bear</span>
      <button id="next" aria-label="Next photo">${icons.arrow}</button>
    </div>
  </dialog>
  <dialog id="listen" aria-labelledby="nowPlaying" data-lenis-prevent>
    <section>
      <div class="spread">
        <h2 id="nowPlaying"></h2>
        <button class="close chip" autofocus>${icons.close} Close</button>
      </div>
      <div id="media"></div>
      <div class="row">
        <a id="externalTrack" target="_blank" rel="noopener"
          >YouTube ${icons.external}</a
        >
        <a id="externalAlbum" target="_blank" rel="noopener"
          >Bandcamp ${icons.external}</a
        >
      </div>
    </section>
  </dialog>
  <dialog id="menu" aria-label="Main menu" data-lenis-prevent>
    <div class="shell spread">
      ${brand}
      <button class="chip close">${icons.close} Close</button>
    </div>
    <nav class="shell"></nav>
  </dialog>
  <dialog id="request" aria-label="Booking inquiry" data-lenis-prevent>
    <div class="box">
      <button aria-label="Close" class="close"><i>${icons.close}</i></button>
      <form>
        <div class="eye">Booking inquiry</div>
        <h2>Tell us about your show.</h2>
        <label>
          Name
          <input
            name="name"
            maxlength="80"
            required
            placeholder="Your name"
            autocomplete="name"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            maxlength="120"
            required
            placeholder="you@company.com"
            autocomplete="email"
          />
        </label>
        <label>
          Event
          <textarea
            name="event"
            maxlength="500"
            rows="4"
            required
            placeholder="Date, venue, city and budget"
          ></textarea>
        </label>

        <p>
          Send via your email app to
          <a href="mailto:${band.email}">${band.email}</a>.
        </p>
        <div class="row choices">
          <button class="pill" type="submit">
            Open email<i>${icons.external}</i>
          </button>
          <button type="button" class="pill outline" id="copy">
            Copy inquiry
          </button>
        </div>
        <p id="status" role="status"></p>
        <textarea
          id="manual"
          readonly
          hidden
          aria-label="Inquiry to copy"
        ></textarea>
      </form>
    </div>
  </dialog>
`;

const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  root = document.documentElement,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Viewport scaling and scrolling
const grid = () => {
  const size = 16 - 16 * ((1920 - innerWidth) / 1920) * 0.6666;
  root.style.fontSize = size > 16 ? size + "px" : "";
};
grid();
addEventListener("resize", grid);
history.scrollRestoration = "manual";
window.scrollTo(0, 0);
let lenis;
let scrollEnabled = true;
function lock(stop) {
  scrollEnabled = !stop;
  if (stop) lenis?.stop();
  else lenis?.start();
  Object.assign(root.style, {
    position: stop ? "relative" : "",
    overflow: stop ? "hidden" : "",
    height: stop ? "100%" : "",
  });
}
if (!reduce)
  import("https://unpkg.com/lenis@1.3.23/dist/lenis.mjs")
    .then(({ default: Lenis }) => {
      lenis = new Lenis({ smoothWheel: true });
      if (!scrollEnabled) lenis.stop();
      requestAnimationFrame(function raf(t) {
        lenis.raf(t);
        requestAnimationFrame(raf);
      });
    })
    .catch(() => {});
const menu = $("#menu"),
  request = $("#request"),
  form = $("form");

// Navigation and band content
const links = [
  ["Home", "#home"],
  ["Live", "#live"],
  ["Music", "#works"],
  ["About", "#about"],
  ["Gallery", "#gallery"],
  ["Press & Radio", "#press"],
  ["Contact", ""],
];
for (const nav of all("nav"))
  nav.innerHTML = links
    .map(([label, url]) =>
      url ? `<a href="${url}">${label}</a>` : `<button class="contact">${label}</button>`,
    )
    .join("");

// Photos in Daniel Bear’s collection order.
const viewer = $("#viewer");
const photo = $("#viewer img");
const expand = $("#expand");
const photos = Array.from({ length: 68 }, (_, i) => String(i + 1).padStart(2, "0"));
let current = 0;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  photo.src = "gallery/" + photos[current] + ".jpg";
  photo.alt = "Refaim by Daniel Bear, photo " + (current + 1);
  $("#position").textContent = photos[current] + " / " + photos.length;
}
for (const [index, id] of photos.entries()) {
  const button = document.createElement("button");
  button.setAttribute("aria-haspopup", "dialog");
  button.innerHTML = `<img src="gallery/thumb-${id}.jpg" loading="lazy" alt="View Refaim photo ${id}">`;
  button.onclick = () => {
    showPhoto(index);
    openDialog(viewer);
  };
  $("#photos").append(button);
}
expand.textContent = "View all " + photos.length + " photos";
expand.onclick = () => {
  const expanded = $("#photos").classList.toggle("expanded");
  expand.setAttribute("aria-expanded", expanded);
  expand.textContent = expanded ? "Show less" : "View all " + photos.length + " photos";
  if (expanded) $("#photos button:nth-child(7)").focus({ preventScroll: true });
  else goTo("#gallery");
};
$("#previous").onclick = () => showPhoto(current - 1);
$("#next").onclick = () => showPhoto(current + 1);
viewer.onkeydown = (event) => {
  if (event.key === "ArrowLeft") showPhoto(current - 1);
  if (event.key === "ArrowRight") showPhoto(current + 1);
};
viewer.onclick = (event) => {
  if (event.target === viewer) closeDialog(viewer);
};
let swipeStart;
photo.ontouchstart = (event) => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
};
photo.ontouchend = (event) => {
  if (!swipeStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - swipeStart.clientX;
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - swipeStart.clientY))) {
    showPhoto(current + (dx < 0 ? 1 : -1));
  }
  swipeStart = null;
};

// Render tracks locally. Load a single third-party player only after a click.
const listen = $("#listen");
function playRelease(record, track) {
  stopFilm();
  const frame = document.createElement("iframe");
  const [title, start] = track ?? [record.title, 0];
  frame.title = track ? title + " on YouTube" : record.title + " on Bandcamp";
  frame.allow = "encrypted-media; picture-in-picture; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  if (track) {
    frame.src = `https://www.youtube-nocookie.com/embed/${record.video}?start=${start}&playsinline=1&rel=0`;
  } else {
    frame.src = `https://bandcamp.com/EmbeddedPlayer/album=${record.album}/size=large/bgcol=f9f5ea/linkcol=a6461e/artwork=small/tracklist=true/transparent=true/`;
    frame.height = 150 + record.tracks.length * 33;
  }
  $("#nowPlaying").textContent = title;
  $("#externalTrack").href =
    `https://www.youtube.com/watch?v=${record.video}&t=${start}s`;
  $("#externalAlbum").href = track
    ? band.bandcamp + "track/" + title.toLowerCase().replaceAll(" ", "-")
    : record.url;
  $("#media").replaceChildren(frame);
  openDialog(listen);
}
listen.onclose = () => $("#media").replaceChildren();

function trackButton(record, track, index) {
  const [name, start] = track;
  const end = record.tracks[index + 1]?.[1] ?? record.duration;
  const seconds = end - start;
  const duration =
    Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  const button = document.createElement("button");
  button.setAttribute("aria-label", "Open " + name + " on YouTube");
  button.setAttribute("aria-haspopup", "dialog");
  button.innerHTML = `<span class="trackPlay"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4v16l13-8z"/></svg></span>
   <span>${name}</span><span>${duration}</span>`;
  button.onclick = () => playRelease(record, track);
  return button;
}

function selectAlbum(id) {
  const record = band.releases.find((item) => item.id === id);
  if (!record || $("#tracks").dataset.current === id) return;
  $("#tracks").dataset.current = id;
  all("[data-album]").forEach((button) =>
    button.setAttribute("aria-pressed", button.dataset.album === id),
  );
  $("#cover").src = id + ".webp";
  $("#cover").alt = record.title + " cover artwork";
  $("#details").innerHTML =
    `<small>${record.label} · ${record.tracks.length} tracks</small><h3>${record.title}</h3>`;
  $("#tracks").replaceChildren(
    ...record.tracks.map((track, index) => trackButton(record, track, index)),
  );
  $("#openBandcamp").onclick = () => playRelease(record);
  $("#streaming").innerHTML = [
    ["Bandcamp", record.url],
    ["Spotify", band.spotify],
    ["Apple Music", record.apple],
  ]
    .map(([label, url]) => `<a href="${url}">${label} ${icons.external}</a>`)
    .join("");
}
all("[data-album]").forEach(
  (button) => (button.onclick = () => selectAlbum(button.dataset.album)),
);
selectAlbum(band.releases[0].id);

// The selected film replaces its poster. Restore the previous one to stop playback.
let activeFilm;
function stopFilm() {
  if (!activeFilm) return;
  activeFilm.frame.replaceWith(activeFilm.button);
  activeFilm = null;
}
for (const button of all("[data-film]")) {
  const video = band.videos[button.dataset.film];
  const poster = button.querySelector("img");
  const base = "https://i.ytimg.com/vi/" + video.youtube + "/";
  const sizes = ["maxresdefault", "hqdefault", "mqdefault"];
  function loadPoster() {
    const size = sizes.shift();
    if (size) poster.src = base + size + ".jpg";
    else {
      poster.hidden = true;
      button.classList.add("no-preview");
    }
  }
  poster.onerror = loadPoster;
  poster.onload = () => {
    if (poster.naturalWidth <= 120) loadPoster();
  };
  loadPoster();

  button.onclick = () => {
    stopFilm();
    const frame = document.createElement("iframe");
    frame.title = video.title;
    frame.src =
      "https://www.youtube-nocookie.com/embed/" + video.youtube + "?rel=0&playsinline=1&autoplay=1";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    button.replaceWith(frame);
    frame.focus();
    activeFilm = { button, frame };
  };
}
const today = new Date();
today.setHours(0, 0, 0, 0);
const concerts = band.shows
  .filter((show) => new Date(show.date + "T00:00:00") >= today)
  .sort((a, b) => a.date.localeCompare(b.date));
$("#dates").innerHTML = concerts
  .map(
    (show) =>
      `<div class="spread"><span>${show.date}</span><strong>${show.venue} · ${show.city}</strong>${show.tickets ? `<a href="${show.tickets}">Tickets ↗</a>` : ""}</div>`,
  )
  .join("");

// Menu, media and booking dialogs
addEventListener("keydown", () => root.classList.add("keyboard"), true);
addEventListener("pointerdown", () => root.classList.remove("keyboard"), true);

function openDialog(dialog) {
  lock(true);
  dialog.showModal();
  dialog.offsetWidth;
  dialog.classList.add("open");
}
async function closeDialog(dialog) {
  dialog.classList.remove("open");
  await Promise.allSettled(dialog.getAnimations().map((a) => a.finished));
  if (!dialog.open) return;
  dialog.close();
  lock(false);
}
for (const dialog of [menu, request, listen, viewer]) {
  dialog.oncancel = (event) => {
    event.preventDefault();
    closeDialog(dialog);
  };
}

const toTop = $("#toTop");
new IntersectionObserver(([entry]) => {
  toTop.hidden = entry.isIntersecting;
}).observe($("#home"));

function goTo(hash, immediate = true) {
  const target = document.getElementById(hash.slice(1)) || $("#home");
  // Keep the next Tab in the destination section after following an anchor.
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (lenis) lenis.scrollTo(target, { immediate });
  else target.scrollIntoView({ behavior: immediate ? "instant" : "smooth" });
}
// Font loading can change the vertical position of a deep link.
if (location.hash) {
  const hash = location.hash;
  document.fonts.ready.then(() => {
    if (location.hash === hash) goTo(hash);
  });
}
addEventListener("popstate", async () => {
  // Unlock scrolling before restoring the section from browser history.
  const dialog = $("dialog[open]");
  if (dialog) await closeDialog(dialog);
  goTo(location.hash);
});

document.addEventListener("click", async (event) => {
  const el = event.target.closest("button,a");
  if (event.target === request || event.target === listen) {
    return closeDialog(event.target);
  }
  if (!el) return;
  if (el.id === "toggle") return openDialog(menu);
  if (el.matches(".close")) return closeDialog(el.closest("dialog"));
  const hash = el.getAttribute("href") || "";
  if (hash.startsWith("#")) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
  }
  if (menu.open) await closeDialog(menu);
  if (el.matches(".contact")) return openDialog(request);
  if (hash.startsWith("#")) {
    if (location.hash !== hash) history.pushState(null, "", hash);
    goTo(hash, hash === "#home" || reduce || event.detail === 0);
  }
});

// The user's email app sends the inquiry. No form data goes to a server.
function draft() {
  const values = new FormData(form);
  const subject = "Refaim booking inquiry";
  const body = [
    "Hello Refaim,",
    "",
    values.get("event").trim(),
    "",
    values.get("name").trim(),
    values.get("email").trim(),
  ].join("\r\n");
  return { subject, body };
}
const statusText = $("#status");
form.oninput = ({ target }) => {
  if (target.required) {
    const blank = target.value && !target.value.trim();
    target.setCustomValidity(blank ? "Please enter more than spaces." : "");
  }
  statusText.textContent = "";
  $("#manual").hidden = true;
};
form.onsubmit = (e) => {
  e.preventDefault();
  const { subject, body } = draft();
  statusText.textContent =
    "Send the draft in your email app. If it doesn’t open, copy your inquiry below.";
  location.href = `mailto:${band.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
$("#copy").onclick = async () => {
  if (!form.reportValidity()) return;
  const { subject, body } = draft();
  const content = `To: ${band.email}\nSubject: ${subject}\n\n${body}`;
  try {
    await navigator.clipboard.writeText(content);
    statusText.textContent =
      "Copied. Paste this into your email app and send it to " +
      band.email +
      ".";
  } catch {
    const fallback = $("#manual");
    fallback.value = content;
    fallback.hidden = false;
    fallback.select();
    statusText.textContent =
      "Copy the selected text and paste it into your email app.";
  }
};

// Cursor trail and cover image
if (!reduce && matchMedia("(any-pointer: fine)").matches) {
  const canvas = $("canvas"),
    cover = document.createElement("canvas"),
    brush = document.createElement("canvas");
  const context = canvas.getContext("2d"),
    brushContext = brush.getContext("2d"),
    source = new Image();
  let dpr,
    r,
    diameter,
    gradient,
    last,
    idle = 121,
    points = [];
  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio, 2);
    r = 143 * dpr;
    diameter = Math.ceil(2 * r);
    const w = (cover.width = canvas.width = Math.round(rect.width * dpr)),
      h = (cover.height = canvas.height = Math.round(rect.height * dpr));
    const s = Math.max(w / source.width, h / source.height);
    cover
      .getContext("2d")
      .drawImage(
        source,
        (w - source.width * s) / 2,
        0,
        source.width * s,
        source.height * s,
      );
    brush.width = brush.height = diameter;
    gradient = brushContext.createRadialGradient(r, r, 0, r, r, r);
    gradient.addColorStop(0, "white");
    gradient.addColorStop(0.55, "rgba(255,255,255,.82)");
    gradient.addColorStop(1, "transparent");
    last = null;
    points = [];
  }
  function stamp([x, y]) {
    brushContext.clearRect(0, 0, diameter, diameter);
    brushContext.globalCompositeOperation = "source-over";
    brushContext.fillStyle = gradient;
    brushContext.fillRect(0, 0, diameter, diameter);
    brushContext.globalCompositeOperation = "source-in";
    brushContext.drawImage(
      cover,
      x - r,
      y - r,
      diameter,
      diameter,
      0,
      0,
      diameter,
      diameter,
    );
    context.globalCompositeOperation = "source-over";
    context.drawImage(brush, x - r, y - r);
  }
  function tick() {
    const drawing = points.length > 0;
    idle = drawing ? 0 : idle + 1;
    if (idle >= 120) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      last = null;
      return;
    }
    const fade = drawing ? 0.016 : Math.min(0.016 + idle * 0.004, 0.5);
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "rgba(0,0,0," + fade + ")";
    context.fillRect(0, 0, canvas.width, canvas.height);
    points.forEach(stamp);
    points = [];
    requestAnimationFrame(tick);
  }
  source.onload = () => {
    resize();
    new ResizeObserver(resize).observe(canvas);
    addEventListener("pointermove", (e) => {
      if (!scrollEnabled) return;
      const rect = canvas.getBoundingClientRect(),
        x = (e.clientX - rect.left) * dpr,
        y = (e.clientY - rect.top) * dpr;
      if (x < -r || y < -r || x > canvas.width + r || y > canvas.height + r) {
        last = null;
        return;
      }
      if (last) {
        const dx = x - last.x,
          dy = y - last.y,
          n = Math.min(
            60,
            Math.ceil(Math.hypot(dx, dy) / Math.max(0.3 * r, 1)),
          );
        for (let i = 1; i <= n; i++)
          points.push([last.x + (dx * i) / n, last.y + (dy * i) / n]);
      } else points.push([x, y]);
      last = { x, y };
      if (idle >= 120) {
        idle = 0;
        requestAnimationFrame(tick);
      }
    });
  };
  source.src = $("#portrait").src;
}
