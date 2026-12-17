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
  <div id="loader">
    <div>
      ${brand}
      <p>Between noise and mantra.</p>
    </div>
    <div class="progress spread micro">
      <b></b>
      Loading
      <output>000</output>
    </div>
  </div>
  <header data-r="150" style="--y: -14px">
    <div class="shell spread">
      <a href="#home">${brand}</a>
      <nav class="row"></nav>
      <div class="row">
        <div class="clock chip">
          <span>Local time</span>
          <time>9:41am</time>
          •
          <div id="date">12 March, 2025</div>
        </div>
        <button
          class="chip"
          id="toggle"
          aria-label="Menu"
          aria-haspopup="dialog"
        >
          ${icons.menu}
          <span>Menu</span>
        </button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section id="home">
      <img
        id="portrait"
        alt="The four members of Refaim outdoors at dusk"
        fetchpriority="high"
        src="refaim.webp"
      />
      <canvas aria-hidden="true"></canvas>
      <div class="mark" data-r="300" aria-hidden="true">REFAIM</div>
      <div class="shell hero">
        <div class="left">
          <div data-r="200">
            <span class="eye">Psychedelic rock · South Tel Aviv</span>
          </div>
          <h1>
            <span class="clip"><span>Between noise</span></span>
            <span class="clip"><span>and mantra.</span></span>
          </h1>
          <div class="actions" data-r="750">
            <div class="row">
              <a class="pill light" href="#works">
                Listen now
                <i>${icons.arrow}</i>
              </a>
              <a class="pill outline plain" href="#live"> Watch live </a>
            </div>
          </div>
        </div>
        <div class="right">
          <div data-r="400" style="--s: 0.96">
            <div class="deck row">
              <img alt="" src="olam-ha-tal.webp" />
              <div class="info">
                <a aria-live="polite" href="#works"></a>
                <div class="spread">
                  <div class="dots row">
                    <b class="active"></b>
                    <b></b>
                    <b></b>
                  </div>
                  <div class="row">
                    <button aria-label="Previous">${icons.arrow}</button>
                    <button aria-label="Next">${icons.arrow}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-r="550">
            <div class="channels row">
              <a href="${band.bandcamp}"> Bandcamp ${icons.external} </a>
              <a href="${band.instagram}"> Instagram ${icons.external} </a>
              <a
                href="https://www.youtube.com/watch?v=${band.videos[0].youtube}"
              >
                YouTube ${icons.external}
              </a>
            </div>
          </div>
        </div>
      </div>
      <div data-r="900" style="--y: 0px">
        <div class="shell spread bar micro">
          <span>Formed in 2022</span>
          <span>Sound Effect Records</span>
          <a href="#about">Scroll to explore　↓</a>
        </div>
      </div>
    </section>
    <section class="shell" id="about">
      <div class="photo" data-r="0">
        <img
          src="sivuv.webp"
          loading="lazy"
          alt="Refaim together outside a theatre"
        />
      </div>
      <div>
        <span class="eye">The band · רפאים</span>
        <h2 id="statement">
          Refaim began in South Tel Aviv in 2022. Four musicians bring together
          <span class="muted"
            >the steady pulse of krautrock, Mediterranean rhythms and the
            winding melodies of Indian ragas.</span
          >
        </h2>
        <div class="members" id="services">
          ${band.players
            .map(
              ([name, role]) =>
                `<div><strong>${name}</strong><p>${role}</p></div>`,
            )
            .join("")}
        </div>
        <a class="pill outline" href="#press"
          >Press kit <i>${icons.arrow}</i></a
        >
      </div>
    </section>
    <section class="shell" id="works">
      <div class="sectionHead spread">
        <div>
          <span class="eye">Discography</span>
          <h2>On record</h2>
        </div>
        <div class="toggle row" role="group" aria-label="Choose a release">
          ${band.releases
            .map(
              (record) =>
                `<button data-album="${record.id}">${record.title}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="record" data-r="0">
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
    <section id="live">
      <div class="shell">
        <div class="sectionHead spread">
          <div>
            <span class="eye">Shows & films</span>
            <h2>Refaim live</h2>
          </div>
          <button class="contact pill light">
            Book a show <i>${icons.external}</i>
          </button>
        </div>
        <div id="dates"></div>
        <div class="films">
          ${band.videos
            .map(
              ({ label, title, poster, youtube }, i) => `
       <figure data-r="${i * 90}">
         <div class="screen">
           <button data-film="${i}" aria-label="Watch ${title} on this page">
             <img loading="lazy" src="${poster}" alt="">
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
    <section id="press" class="shell">
      <div data-r="0">
        <span class="eye">For promoters & media</span>
        <h2>Press &amp; Radio</h2>
        <p>
          For high-resolution originals and technical riders, open the full kit.
        </p>
        <a class="pill" href="${band.press}"
          >Full press kit<i>${icons.external}</i></a
        >
      </div>
      <div class="downloads">
        ${[
          ["Band biography", "press-kit.txt", "TXT"],
          ["Band photo", "refaim.webp", "WebP"],
          ["Studio portrait", "portrait.webp", "WebP"],
          ["Logo artwork", "refaim-logo.png", "PNG"],
        ]
          .map(
            ([title, file, type]) => `
      <a download href="${file}" class="spread">
        ${type === "TXT" ? '<span class="print">R</span>' : `<img loading="lazy" alt="" src="${type === "PNG" ? "emblem.webp" : file}">`}
        <strong>${title}</strong><small>${type}</small><i>${icons.arrow}</i>
      </a>`,
          )
          .join("")}
      </div>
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
        <h2>
          <span class="clip"><span>Bring Refaim</span></span>
          <span class="clip"><span>to your stage.</span></span>
        </h2>
        <button class="pill light contact">
          Booking inquiry
          <i>${icons.external}</i>
        </button>
      </div>
      <div class="cols">
        <div>
          ${brand}
          <p>Psychedelic rock from South Tel Aviv.</p>
        </div>
        <div>
          <small>Band</small>
          <a href="#about">About</a>
          <a href="#services">Lineup</a>
          <a href="#press"> Press kit ${icons.external} </a>
        </div>
        <div>
          <small>Listen & watch</small>
          <a href="${band.links}">Streaming platforms</a>
          <a href="${band.bandcamp}">Bandcamp</a>
          <a href="#live">Live session</a>
        </div>
        <div>
          <small>Connect</small>
          <a href="${band.instagram}">Instagram</a>
          <a href="mailto:${band.email}">${band.email}</a>
          <button class="contact">Contact</button>
        </div>
      </div>
      <div class="legal spread">
        <span>© 2026 Refaim. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </div>
    <div class="mark" aria-hidden="true">REFAIM</div>
  </footer>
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
  <dialog id="menu" aria-label="Main menu">
    <div class="shell spread">
      ${brand}
      <button class="chip close">${icons.close} Close</button>
    </div>
    <nav class="shell"></nav>
    <div class="shell spread bar micro">
      <span>
        Local time —
        <time></time>
      </span>
      <button class="contact">Booking inquiry →</button>
    </div>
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
          <button type="button" class="pill outline plain" id="copy">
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
let lenis,
  scrollEnabled = false,
  ready = false;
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
lock(true);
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
  ["Music", "#works"],
  ["Live", "#live"],
  ["About", "#about"],
  ["Press & Radio", "#press"],
  ["Contact", ""],
];
for (const nav of all("nav"))
  nav.innerHTML = links
    .map(([label, url], i) => {
      const inside =
        (nav.closest("dialog") ? "<span>0" + (i + 1) + "</span>" : "") + label;
      return url
        ? '<a style="--delay:' +
            (80 + i * 45) +
            'ms" href="' +
            url +
            '" ' +
            (!i ? 'aria-current="page"' : "") +
            ">" +
            inside +
            "</a>"
        : '<button style="--delay:305ms" class="contact">' +
            inside +
            "</button>";
    })
    .join("");
// Render tracks locally. Load a single third-party player only after a click.
const listen = $("#listen");
function playRelease(record, track) {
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
  open(listen);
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
for (const button of all("[data-film]")) {
  button.onclick = () => {
    if (activeFilm) {
      activeFilm.frame.replaceWith(activeFilm.button);
    }
    const video = band.videos[button.dataset.film];
    const frame = document.createElement("iframe");
    frame.title = video.title;
    frame.src =
      "https://www.youtube-nocookie.com/embed/" + video.youtube + "?rel=0";
    frame.allow = "encrypted-media; picture-in-picture; fullscreen";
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

// Hero carousel links to the selected album or the live session.
const features = [...band.releases, band.videos[0]];
let index = 0;
function feature(step = 0) {
  index = (index + step + features.length) % features.length;
  const item = features[index];
  const slot = $(".info a");
  slot.href = item.id ? "#works" : "#live";
  slot.onclick = () => selectAlbum(item.id);
  slot.innerHTML = `<small>${item.label}</small><strong>${item.id ? item.title : "Tchusha"} ↘</strong>`;
  $(".deck img").src = item.poster || item.id + ".webp";
  all(".dots b").forEach((dot, i) =>
    dot.classList.toggle("active", index === i),
  );
  if (step && !reduce)
    slot.animate(
      [
        { opacity: 0, transform: "translateY(" + step * 14 + "px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" },
    );
}
$(".deck").onclick = (e) => {
  if (!e.target.closest("a"))
    feature(e.target.closest("button") === $(".info button") ? -1 : 1);
};
feature();
// Local clock
function clock() {
  const d = new Date(),
    h = d.getHours();
  all("time").forEach(
    (el) =>
      (el.textContent =
        (h % 12 || 12) +
        ":" +
        String(d.getMinutes()).padStart(2, "0") +
        (h < 12 ? "am" : "pm")),
  );
  $("#date").textContent =
    d.getDate() +
    " " +
    d.toLocaleString("en", { month: "long" }) +
    ", " +
    d.getFullYear();
}
clock();
setInterval(clock, 1000);

// Menu and booking dialog
function open(d) {
  lock(true);
  d.showModal();
  d.offsetWidth;
  d.classList.add("open");
}
async function close(d) {
  if (!d?.open) return;

  d.classList.remove("open");
  await new Promise((r) => setTimeout(r, reduce ? 0 : 300));
  d.close();
  lock(false);
}
for (const d of [menu, request, listen])
  d.oncancel = (e) => {
    e.preventDefault();
    close(d);
  };
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button,a");
  if (e.target === request || e.target === listen) return close(e.target);
  if (!el) return;
  if (el.id === "toggle") return open(menu);
  if (el.matches(".close")) return close(el.closest("dialog"));
  const hash = el.getAttribute("href") || "";
  if (hash.startsWith("#")) e.preventDefault();
  if (menu.open) await close(menu);
  if (el.matches(".contact")) return open(request);
  if (hash.startsWith("#")) {
    if (location.hash !== hash) history.pushState(null, "", hash);
    scrollEnabled = false;
    setTimeout(() => {
      const top = $(hash).getBoundingClientRect().top + scrollY;
      if (lenis) lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
      if (hash === "#main") {
        $("main").tabIndex = -1;
        $("main").focus({ preventScroll: true });
      }
    }, 50);
    setTimeout(
      () => (scrollEnabled = !document.querySelector("dialog[open]")),
      100,
    );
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
form.oninput = () => {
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
// Entrance animations
const delay = (el, t) => el.style.setProperty("--d", t + "ms");
all("[data-r]").forEach((el) => delay(el, el.dataset.r));
all("h1 .clip").forEach((el, i) => delay(el, 250 + i * 120));
all("footer .clip").forEach((el, i) => delay(el, i * 100));
for (const h of all("#works h2,#live h2,#press h2")) {
  h.innerHTML = "<span>" + h.textContent + "</span>";
  h.classList.add("clip");
  delay(h, 120);
}
let word = 0;
for (const node of [$("#statement").firstChild, $(".muted").firstChild]) {
  const frag = document.createDocumentFragment();
  for (const w of node.textContent.trim().split(/\s+/)) {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = w;
    delay(span, 35 * word++);
    frag.append(span, " ");
  }
  node.replaceWith(frag);
}
const io = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  }),
);

// Intro loader
const start = performance.now();
requestAnimationFrame(function intro(now) {
  const t = reduce ? 1 : Math.min(1, (now - start) / 950),
    v = Math.round(100 * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2));
  $("output").textContent = String(v).padStart(3, "0");
  $(".progress b").style.width = v + "%";
  if (t < 1) return requestAnimationFrame(intro);
  $("#loader").classList.add("exit");
  setTimeout(
    () => {
      $("#loader").remove();
      ready = true;
      lock(false);
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      all("[data-r],.clip,.word").forEach((el) => io.observe(el));
    },
    reduce ? 0 : 700,
  );
});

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
        (h - source.height * s) / 2,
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
      if (!ready || !scrollEnabled) return;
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
  source.src = "portrait.webp";
}
