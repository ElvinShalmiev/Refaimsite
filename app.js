"use strict";
const icons = {
  spark: `<svg aria-hidden="true" viewBox="0 0 48 48" fill="currentColor"><path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z"/></svg>`,
  menu: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  external: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  arrow: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  globe: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"><circle cx="12" cy="12" r="9.25"/><path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5"/></svg>`,
  close: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"/></svg>`,
};
// Render the page before attaching controls.
document.body.innerHTML = /* HTML */ `
<a href="#main" class="skip">Skip to content</a>
<div id="loader">
  <div>
    <span class="brand">${icons.spark} Refaim</span>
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
    <a href="#home"><span class="brand">${icons.spark} Refaim</span></a>
    <nav class="row"></nav>
    <div class="row">
      <div class="clock chip">
        <span>Local time</span>
        <time>9:41am</time>
        •
        <div id="date">12 March, 2025</div>
      </div>
      <button class="chip" id="toggle" aria-label="Menu">
        ${icons.menu}
        <span>Menu</span>
      </button>
    </div>
  </div>
</header>
<main id="main">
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
            <a class="pill light" href="https://linktr.ee/refaim.music">
              Listen now
              <i>${icons.external}</i>
            </a>
            <a
              class="pill outline plain"
              href="https://www.youtube.com/watch?v=y5NXs6S0v8s"
            >
              Watch live
            </a>
          </div>
        </div>
      </div>
      <div class="right">
        <div data-r="400" style="--s: 0.96">
          <div class="deck row">
            <img alt="" src="olam-ha-tal.webp" />
            <div class="info">
              <a aria-live="polite" href="https://linktr.ee/refaim.music">
                <small>EP · 2026</small>
                <strong>Olam Ha Tal ↗</strong>
              </a>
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
            <a href="https://refaim.bandcamp.com/album/heut-3">
              Bandcamp ${icons.external}
            </a>
            <a href="https://www.instagram.com/refaim.music/">
              Instagram ${icons.external}
            </a>
            <a href="https://www.youtube.com/watch?v=y5NXs6S0v8s">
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
    <div class="globe">
      ${icons.globe}
      <span class="eye">The band</span>
      <p class="row">
        ${icons.globe} From South Tel Aviv to stages across Europe.
      </p>
    </div>
    <div>
      <h2 id="statement">
        Refaim began in South Tel Aviv in 2022. Four musicians bring together
        <span class="muted">
          the steady pulse of krautrock, Mediterranean rhythms and the winding
          melodies of Indian ragas.
        </span>
      </h2>
      <div class="spread social">
        <div>
          <p>Find us online</p>
          <div class="row">
            <a
              href="https://www.instagram.com/refaim.music/"
              aria-label="Instagram"
            >
              ◎
            </a>
            <a
              href="https://refaim.bandcamp.com/album/heut-3"
              aria-label="Bandcamp"
            >
              ◢
            </a>
            <a
              href="https://www.youtube.com/watch?v=y5NXs6S0v8s"
              aria-label="YouTube"
            >
              ▸
            </a>
          </div>
        </div>
        <a
          class="pill outline"
          href="https://drive.google.com/drive/folders/1SOhMGXUVqz9tsuO9L0XpnehwaX_aR1vM"
        >
          Press kit
          <i>${icons.external}</i>
        </a>
      </div>
    </div>
  </section>
  <section class="shell band">
    <div><b>Noise</b></div>
    <div><b>Into</b></div>
    <div><b>${icons.arrow}</b></div>
    <div><b>Mantra</b></div>
  </section>
  <section class="shell" id="works">
    <span class="eye">Discography & film</span>
    <h2>Music & videos</h2>
    <div class="cards"></div>
  </section>
  <section class="shell" id="services">
    <div class="eye">Lineup</div>
    <h2>Meet Refaim</h2>
    <div id="rows"></div>
  </section>
  <section class="shell">
    <div class="panel" data-r="0" style="--y: 40px">
      <div class="eye">By the numbers</div>
      <h2>On record and on stage</h2>
      <div class="numbers"></div>
    </div>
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
        <span class="brand">${icons.spark} Refaim</span>
        <p>Psychedelic rock from South Tel Aviv.</p>
      </div>
      <div>
        <small>Band</small>
        <a href="#about">About</a>
        <a href="#services">Lineup</a>
        <a
          href="https://drive.google.com/drive/folders/1SOhMGXUVqz9tsuO9L0XpnehwaX_aR1vM"
        >
          Press kit ${icons.external}
        </a>
      </div>
      <div>
        <small>Listen & watch</small>
        <a href="https://linktr.ee/refaim.music">Streaming platforms</a>
        <a href="https://refaim.bandcamp.com/album/heut-3">Bandcamp</a>
        <a href="https://www.youtube.com/watch?v=y5NXs6S0v8s">Live session</a>
      </div>
      <div>
        <small>Connect</small>
        <a href="https://www.instagram.com/refaim.music/">Instagram</a>
        <a href="mailto:refaim.music@gmail.com">refaim.music@gmail.com</a>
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
<dialog id="menu" aria-label="Main menu">
  <div class="shell spread">
    <span class="brand">${icons.spark} Refaim</span>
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
        <input required placeholder="Your name" autocomplete="name" />
      </label>
      <label>
        Email
        <input
          type="email"
          required
          placeholder="you@company.com"
          autocomplete="email"
        />
      </label>
      <label>
        Event
        <textarea
          rows="4"
          required
          placeholder="Date, venue, city and budget"
        ></textarea>
      </label>
      <div class="spread">
        <p>
          Demo form only. For bookings, email
          <br />
          <a href="mailto:refaim.music@gmail.com">refaim.music@gmail.com</a>
        </p>
        <button class="pill" type="submit">
          <span>Send request</span>
          <i>${icons.external}</i>
        </button>
      </div>
    </form>
    <div class="success" hidden>
      ${icons.spark}
      <h2>Request received</h2>
      <p>
        This was a demo. No message was sent.
        <br />
        <a href="mailto:refaim.music@gmail.com">
          Email Refaim to confirm your inquiry.
        </a>
      </p>
      <button class="pill plain close">Close</button>
    </div>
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
  form = $("form"),
  success = $(".success");

// Navigation and band content
const links = [
  ["Home", "#home"],
  ["Music", "#works"],
  ["Live", "https://www.youtube.com/watch?v=y5NXs6S0v8s"],
  ["About", "#about"],
  ["Lineup", "#services"],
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
const images = ["olam-ha-tal.webp", "heut.webp", "live.webp", "sivuv.webp"];
const records = [
  [
    "EP · 2026",
    "Olam Ha Tal",
    "A four-track EP that takes its name from a haiku by Kobayashi Issa.",
    "https://linktr.ee/refaim.music",
    "4 tracks",
    "Listen",
  ],
  [
    "LP · 2025",
    "Heut",
    "The debut album, recorded live over a single weekend.",
    "https://refaim.bandcamp.com/album/heut-3",
    "9 tracks",
    "Bandcamp",
  ],
  [
    "Live session",
    "Refaim live",
    "Watch the quartet play together in a live session.",
    "https://www.youtube.com/watch?v=y5NXs6S0v8s",
    "Video",
    "YouTube",
  ],
  [
    "Music video",
    "Sivuv",
    "The seventh track from Heut, on film.",
    "https://drive.google.com/file/d/1kzGZ8n0J5lwH_rpmmAvy8ulZJMjGg7Zb/view",
    "Video",
    "Watch",
  ],
];
$(".cards").innerHTML = records
  .map(
    ([type, name, desc, url, a, b], i) =>
      '<div><a href="' +
      url +
      '"><article><img loading="lazy" alt="" src="' +
      images[i] +
      '"><div class="spread micro">' +
      type +
      "<i>" +
      icons.external +
      "</i></div><div><h3>" +
      name +
      "</h3><p>" +
      desc +
      '</p><span class="tag">' +
      a +
      '</span><span class="tag">' +
      b +
      " " +
      icons.external +
      "</span></div></article></a></div>",
  )
  .join("");
const players = [
  ["Yuval Manor", "Guitar & vocals"],
  ["Roni G", "Drums & vocals"],
  ["Elvin Shelly", "Bass"],
  ["Tomer Ben", "Guitar"],
];
$("#rows").innerHTML = players
  .map(
    ([name, role], i) =>
      '<div><a href="https://www.youtube.com/watch?v=y5NXs6S0v8s" class="service" aria-label="' +
      name +
      ", " +
      role +
      ' — watch live"><span>0' +
      (i + 1) +
      "</span><h3>" +
      name +
      '<small style="display:block;color:#888;margin-top:.4rem">' +
      role +
      "</small></h3><p>Watch the live session</p><i>" +
      icons.external +
      "</i></a></div>",
  )
  .join("");
$(".numbers").innerHTML = [
  [4, "Band members"],
  [9, "Tracks on Heut"],
  [4, "Tracks on Olam Ha Tal"],
  [2, "European tours"],
]
  .map(
    ([v, t]) =>
      '<div><strong data-count="' + v + '">0</strong><p>' + t + "</p></div>",
  )
  .join("");

// Featured releases
let index = 0;
$(".deck").onclick = (e) => {
  if (e.target.closest("a")) return;
  const dir = e.target.closest("button") === $(".info button") ? -1 : 1;
  index = (index + dir + 3) % 3;
  const [type, name, , url] = records[index],
    slot = $(".info a");
  slot.href = url;
  slot.innerHTML =
    "<small>" + type + "</small><strong>" + name + " ↗</strong>";
  $(".deck img").src = images[index];
  all(".dots b").forEach((b, i) => b.classList.toggle("active", i === index));
  if (!reduce)
    slot.animate(
      [
        { opacity: 0, transform: "translateY(" + 14 * dir + "px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" },
    );
};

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
let sending, reset;
function open(d) {
  clearTimeout(reset);
  if (d === request) clearForm();
  lock(true);
  d.showModal();
  d.offsetWidth;
  d.classList.add("open");
}
function clearForm() {
  form.reset();
  form.hidden = false;
  success.hidden = true;
  form.querySelector("button").disabled = false;
  $("form button span").textContent = "Send request";
}
async function close(d) {
  if (!d?.open) return;
  clearTimeout(sending);
  d.classList.remove("open");
  await new Promise((r) => setTimeout(r, reduce ? 0 : 300));
  d.close();
  lock(false);
  if (d === request) reset = setTimeout(clearForm, 300);
}
for (const d of [menu, request])
  d.oncancel = (e) => {
    e.preventDefault();
    close(d);
  };
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button,a");
  if (e.target === request) return close(request);
  if (!el) return;
  if (el.id === "toggle") return open(menu);
  if (el.matches(".close")) return close(el.closest("dialog"));
  const hash = el.getAttribute("href") || "";
  if (hash.startsWith("#")) e.preventDefault();
  if (menu.open) await close(menu);
  if (el.matches(".contact")) return open(request);
  if (hash.startsWith("#")) {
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

// Demo only. This form does not send or store messages.
form.onsubmit = (e) => {
  e.preventDefault();
  $("form button span").textContent = "Sending…";
  $("form button").disabled = true;
  sending = setTimeout(() => {
    form.hidden = true;
    success.hidden = false;
    $(".success button").focus();
  }, 650);
};

// Scroll-driven statistics
function count() {
  for (const n of all("[data-count]")) {
    const r = n.parentElement.getBoundingClientRect(),
      progress = Math.min(
        1,
        Math.max(0, (innerHeight - r.top) / ((innerHeight + r.height) / 2)),
      );
    n.textContent = Math.round(n.dataset.count * (reduce ? 1 : progress));
  }
}
let pending = false;
addEventListener("scroll", () => {
  if (!pending) {
    pending = true;
    setTimeout(() => {
      pending = false;
      count();
    }, 30);
  }
});
addEventListener("resize", count);

// Entrance animations
const delay = (el, t) => el.style.setProperty("--d", t + "ms");
for (const [selector, step, y] of [
  [".band>div", 120, 28],
  [".cards>div", 90, 48],
  ["#rows>div", 80, 24],
  [".numbers>div", 90, 20],
]) {
  all(selector).forEach((el, i) => {
    el.dataset.r = i * step;
    el.style.setProperty("--y", y + "px");
  });
}
all("[data-r]").forEach((el) => delay(el, el.dataset.r));
all("h1 .clip").forEach((el, i) => delay(el, 250 + i * 120));
all("footer .clip").forEach((el, i) => delay(el, i * 100));
for (const h of all("#works h2,#services h2,.panel h2")) {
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
  const t = reduce ? 1 : Math.min(1, (now - start) / 1300),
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
      count();
      all("[data-r],.clip,.word").forEach((el) => io.observe(el));
    },
    reduce ? 0 : 700,
  );
});

// Cursor trail and cover image
if (!reduce) {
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
