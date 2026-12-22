"use strict";
// A language-specific URL keeps English as the default and allows sharing Hebrew links.
const hebrew = new URLSearchParams(location.search).get("lang") === "he";
const t = (en, he) => hebrew ? he : en;
document.documentElement.lang = t("en", "he");
document.documentElement.dir = t("ltr", "rtl");
if (hebrew) {
  document.title = "רפאים — רוק פסיכדלי מדרום תל אביב";
  document.querySelector('meta[name="description"]').content =
    "האזינו לאלבומים של רפאים, צפו בהופעות ובקליפים וצרו קשר להזמנת הופעה.";
}

const hebrewNames = {
  "Yuval Manor": "יובל מנור",
  "Roni G": "רוני ג׳י",
  "Elvin Shelly": "אלווין שלי",
  "Tomer Ben": "תומר בן",
};
const hebrewRoles = {
  "Guitar & vocals": "גיטרה ושירה",
  "Drums & vocals": "תופים ושירה",
  Bass: "בס",
  Guitar: "גיטרה",
};
function pressDate(date) {
  if (!hebrew) return date;
  const months = { Mar: "מרץ", Apr: "אפריל", Jun: "יוני", Oct: "אוקטובר", Nov: "נובמבר" };
  return date.replace(/[A-Za-z]+/, month => months[month] || month);
}
const icons = {
  menu: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  external: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  arrow: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  close: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"/></svg>`,
};
const wordmark = `<img class="wordmark" src="refaim-${t("en", "he")}.svg" alt="${t("REFAIM", "רפאים")}">`;
const brand = `<span class="brand"><img class="seal" src="refaim-symbol.svg" alt="">${wordmark}</span>`;
const epkFile = t("REFAIM-EPK-EN.pdf", "REFAIM-EPK-HE.pdf");
const epkLink = `<a class="epk" href="${epkFile}" download="${epkFile}" type="application/pdf">
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
    <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
  </svg>
  <span>${t("Download EPK", "הורדת תיק עיתונות")}</span>
  <bdi>PDF</bdi>
</a>`;

// Render the page before attaching controls.
document.body.innerHTML = /* HTML */ `
  <a href="#main" class="skip">${t("Skip to content", "דילוג לתוכן")}</a>
  <header>
    <div class="shell spread">
      <a href="#home" aria-label="${t("Refaim home", "רפאים – דף הבית")}">${brand}</a>
      <nav class="row" aria-label="${t("Main", "ניווט ראשי")}"></nav>
      <div class="row tools">
        <a id="language" lang="${t("he", "en")}" href="${t("?lang=he","?lang=en")}" hreflang="${t("he", "en")}">
          ${t("עברית", "English")}
        </a>
        <button class="chip" id="toggle" aria-haspopup="dialog">
          ${t("Menu", "תפריט")} ${icons.menu}
        </button>
      </div>
    </div>
  </header>
  <a id="toTop" href="#home" aria-label="${t("Back to top", "חזרה לראש העמוד")}" title="${t("Back to top", "חזרה לראש העמוד")}" hidden>
    ${icons.arrow}
  </a>
  <main id="main" tabindex="-1">
    <section id="home">
      <div class="stage">
        <img id="portrait" src="gallery/16.jpg" alt="${t("The four members of Refaim standing among sunlit trees", "ארבעת חברי רפאים בין העצים באור השמש")}" fetchpriority="high">
        <canvas aria-hidden="true"></canvas>
        <div class="bill">
          <p class="tagline">${t(
            "In the space between noise and mantra<br class=mobile-break> lies the musical essence of",
            "בחלל שבין רעש ומנטרה טמונה ההוויה המוזיקלית של להקת"
          )}</p>
          <h1>${wordmark}</h1>
          <div class="actions row">
            <a class="pill light" href="#works">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg>
              ${t("Listen now", "להאזנה")}
            </a>
            <a class="watch row" href="#live">${t("Watch live", "לצפייה בהופעה")} ${icons.arrow}</a>
          </div>
        </div>
      </div>
    </section>
    <section id="live">
      <div class="shell">
        <div class="sectionHead spread">
          <h2>${t("Live", "הופעות")}</h2>
          <div class="booking-actions">
            <button class="contact pill light">
              ${t("Book a show", "להזמנת הופעה")} <i>${icons.external}</i>
            </button>
            ${epkLink}
          </div>
        </div>
        <div id="dates"></div>
        <div class="films">
          ${band.videos
            .map(
              ({ label, title, youtube }, i) => `
       <figure>
         <div class="screen">
           <button data-film="${i}" aria-label="${t("Watch " + title + " on this page", "צפייה כאן ב־" + title)}">
             <img loading="lazy" alt="">
             <span class="play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3v18l14-9z"/></svg></span>
           </button>
         </div>
         <figcaption class="spread"><span><bdi>${t(title, i === 0 ? "תחושה (לייב ברחם)" : title)}</bdi> <small>${t(label, i === 0 ? "ביצוע חי" : "קליפ רשמי")}</small></span>
           <a href="https://www.youtube.com/watch?v=${youtube}" aria-label="${t("Open " + title + " on YouTube", "צפייה ב־YouTube · " + title)}">YouTube ${icons.external}</a>
         </figcaption>
       </figure>`,
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="shell" id="works">
      <div class="sectionHead spread">
        <h2>${t("Music", "מוזיקה")}</h2>
        <div class="toggle row" role="group" aria-label="${t("Choose a release", "בחירת אלבום")}">
          ${band.releases
            .map(
              (record) =>
                `<button data-album="${record.id}">${record.title}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="record">
        <div class="artwork">
          <div class="sleeve"><img id="cover" loading="lazy" alt="" /></div>
          <figure id="haiku">
            <blockquote>${t(
              "This dewdrop world –<br>is a dewdrop world,<br>and yet…",
              "עולם הטל<br>אכן עולם הטל<br>ובכל זאת."
            )}</blockquote>
            <figcaption>${t("Kobayashi Issa", "קוביאשי איסה")}</figcaption>
          </figure>
        </div>
        <div class="player">
          <div id="details" aria-live="polite"></div>
          <div id="tracks"></div>
          <button id="openBandcamp" aria-haspopup="dialog">
            ${t("Use Bandcamp player", "פתיחה בנגן Bandcamp")}
          </button>
          <div id="streaming" class="row"></div>
        </div>
      </div>
    </section>
    <section class="shell" id="about">
      <div class="photo">
        <img
          src="gallery/61.jpg"
          loading="lazy"
          alt="${t("The four members of Refaim seated among trees in golden light", "ארבעת חברי רפאים יושבים בין העצים באור זהוב")}"
        />
      </div>
      <div>
        <span class="eye">${t("Psychedelic rock · South Tel Aviv · רפאים", "רוק פסיכדלי · דרום תל אביב")}</span>
        <h2>${t("About", "על הלהקה")}</h2>
        <p id="statement">${t(
          "In the space between noise and mantra lies the musical essence of REFAIM.",
          "בחלל שבין רעש ומנטרה טמונה ההוויה המוזיקלית של להקת רפאים."
        )}</p>
        <div class="sound biography">
          ${t(`
            <p>Drawing inspiration from dreams, nature, and an animistic sense of existence, the band creates immersive sonic journeys that unfold as a shared experience of space and time.</p>
            <p>REFAIM’s music draws on generations of psychedelia, weaving together tribal chants, Indian ragas, Mediterranean rhythms and scales, expressive jazz, rock ’n’ roll, and krautrock. These influences flow together into a profound, ritualistic listening experience.</p>
            <p>Together, the four musicians create an atmosphere of mystery, drifting between a rich contemporary sound and an ancient ritual shrouded in smoke and light.</p>
            <p>REFAIM’s debut album, Heut (Being), came out in 2025 on Sound Effect Records.</p>
            <p>In October 2026, the band released the four-track EP Olam Ha Tal (This Dewdrop World), taking its title from a haiku by the Japanese poet Kobayashi Issa on the impermanence of existence:</p>
            <blockquote>This dewdrop world –<br>is a dewdrop world,<br>and yet…</blockquote>
            <p>Two European tours over the past year and numerous festival appearances have shaped REFAIM into a distinctive and compelling live act.</p>
          `, `
            <p>מתוך חלומות, עולם הטבע והתודעה האנימיסטית יונקת הלהקה השראה ומתרגמת את צליליה לחוויית משך קולקטיבית.</p>
            <p>המוזיקה של חברי ההרכב נשענת על קורי העכביש של הפסיכדליה לדורותיה – החל משירה שבטית, ראגות הודיות, ריתמוס וסולמות ים־תיכוניים, ג׳אז אקספרסיבי, רוקנרול וקראוט. כל אלה נשפכים יחדיו אל הנהר המוזיקלי של רפאים ויוצרים חוויית האזנה ריטואליסטית עמוקה.</p>
            <p>בניגונם ארבעת חברי ההרכב מייצרים איכות של מסתורין השטה בין סאונד מודרני עשיר לטקס עתיק אפוף עשן וזוהר. היצירה הענפה של רפאים, המשלבת שירי ערש, מזמורי תפילה וצלילות רוקנרול רפטטיביות, מציבה את ההרכב בתור אחד הקולות הייחודיים בסצנת האינדי הישראלית.</p>
            <p>אלבום הבכורה של רפאים, ״היות״, יצא ב־2025 בלייבל היווני <bdi>Sound Effect Records</bdi>.</p>
            <p>באוקטובר 2026 הלהקה הוציאה EP קצר בעל ארבעה קטעים בשם ״עולם הטל״ (על שם ההייקו של המשורר היפני קוביאשי איסה, העוסק בארעיות הקיום).</p>
            <blockquote>עולם הטל<br>אכן עולם הטל<br>ובכל זאת.</blockquote>
            <p>אחרי שני טורים אירופאיים בשנה החולפת ושלל הופעות במיני פסטיבלים בארץ, רפאים התגבשה להיות תופעת לייב מסקרנת, מושכת וייחודית.</p>
          `)}
        </div>
        <div class="discography" role="group" aria-label="${t("Releases", "אלבומים")}">
          ${band.releases.map(({ id, title, label }) => `
            <a href="#works" data-release="${id}">
              <img src="${id}.webp" loading="lazy" alt="" width="48" height="48">
              <span><small>${label.slice(-4)}</small><bdi>${title}</bdi></span>
              ${icons.arrow}
            </a>
          `).join("")}
        </div>
        <div class="members" id="services">
          ${band.players
            .map(
              ([name, role]) =>
                `<div><strong>${t(name, hebrewNames[name] ?? name)}</strong><p>${t(role, hebrewRoles[role])}</p></div>`,
            )
            .join("")}
        </div>
        ${epkLink}
      </div>
    </section>
    <section class="shell" id="gallery">
      <div class="spread">
        <h2>${t("Gallery", "גלריה")}</h2>
        <span>${t("Photography by Daniel Bear", "צילום · Daniel Bear")}</span>
      </div>
      <div id="photos"></div>
      <button class="pill outline" id="expand" aria-controls="photos" aria-expanded="false"></button>
    </section>
    <section id="press" class="shell">
      <h2>${t("Press &amp; Radio", "עיתונות ורדיו")}</h2>
      ${[
        {
          heading: t("Articles", "כתבות"),
          items: [
            [t("Olam Ha Tal EP stream", "האזנה למיני־אלבום עולם הטל"), "Prog Rock Journal", "29 Nov 2026", "https://progrockjournal.com/news-refaim-unveil-official-full-stream-for-new-four-track-ep-olam-ha-tal/"],
            ["Slice of Gathering &amp; Iboga", "Izraelinfo", "12 Jun 2026", "https://izraelinfo.com/2026/06/12/heti-klipzur-izraeli-koncertajanlo-meridiano-asaf-avidan-ipo/"],
            [t("Live in Munich", "הופעה במינכן"), "Kulturforum", "14 Nov 2025", "https://gerhardemmerkunst.wordpress.com/2025/11/14/refaim-schmierestehen-stattpark-olga-munchen-2025-11-13/"],
            [t("Sivuv premiere &amp; debut album Heut", "בכורה לקליפ סיבוב ואלבום הבכורה Heut"), "It’s Psychedelic Baby Magazine", "Apr 2025", "https://www.psychedelicbabymag.com/2025/04/sivuv-by-refaim-new-album-heut.html"],
          ],
        },
        {
          heading: t("Radio broadcasts", "שידורי רדיו"),
          items: [
            ["Such a Weird Memory", "KZradio", "21 Nov 2026", "https://www.kzradio.net/shows/asaf-kaplan-show/70466"],
            ["Mental Skull", "KZradio", "26 Oct 2026", "https://www.kzradio.net/shows/migdalor/70159"],
            ["Blue Velvet · <bdi lang='he'>באולפן עם רפאים</bdi>", "KZradio", "3 Mar 2026", "https://www.kzradio.net/shows/blue-velvet/67988"],
            [t("Shaking Dust from Indienegev", "מנערים אבק מאינדינגב"), "KZradio", "17 Nov 2025", "https://www.kzradio.net/shows/or-bazaviot/66802", "https://kzradio.podbean.com/e/uri-zer-aviv-shaking-dust-from-indienegev-17-11-25/"],
          ],
        },
      ].map(({ heading, items }) => `
        <div class="coverage">
          <h3>${heading}</h3>
          <ul>
            ${items.map(([title, source, date, url, replay]) => `
              <li>
                <a class="spread" href="${url}" target="_blank" rel="noopener noreferrer">
                  <span><strong>${title}</strong><bdi>${source}</bdi> · ${pressDate(date)}</span>
                  ${icons.external}
                </a>
                ${replay ? `<a class="replay" href="${replay}" target="_blank" rel="noopener noreferrer">${t("Listen on Podbean", "להאזנה ב־Podbean")} ${icons.external}</a>` : ""}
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
        <h2>${t("Bring Refaim to your stage.", "רפאים על הבמה שלכם")}</h2>
        <div class="booking-actions">
          <button class="pill light contact">
            ${t("Booking inquiry", "הזמנת הופעה")}
            <i>${icons.external}</i>
          </button>
          ${epkLink}
        </div>
      </div>
      <div class="legal spread">
        <span>© 2026 Refaim</span>
        <div class="channels row">
          <a href="${band.instagram}">Instagram</a>
          <a href="${band.bandcamp}">Bandcamp</a>
          <a href="https://www.youtube.com/watch?v=${band.videos[0].youtube}">YouTube</a>
          <a href="${band.links}">${t("Streaming platforms", "כל שירותי ההאזנה")}</a>
          <a href="mailto:${band.email}">${band.email}</a>
        </div>
      </div>
    </div>
  </footer>
  <dialog id="viewer" dir="ltr" aria-label="${t("Refaim photography by Daniel Bear", "רפאים בצילומיו של Daniel Bear")}" data-lenis-prevent>
    <div class="spread">
      <span aria-live="polite" id="position" dir="ltr"></span>
      <button class="close chip">${icons.close} ${t("Close", "סגירה")}</button>
    </div>
    <img alt="" />
    <div class="spread">
      <button id="previous" aria-label="${t("Previous photo", "התמונה הקודמת")}">${icons.arrow}</button>
      <span>© Daniel Bear</span>
      <button id="next" aria-label="${t("Next photo", "התמונה הבאה")}">${icons.arrow}</button>
    </div>
  </dialog>
  <dialog id="listen" aria-labelledby="nowPlaying" data-lenis-prevent>
    <section>
      <div class="spread">
        <h2 id="nowPlaying"></h2>
        <button class="close chip" autofocus>${icons.close} ${t("Close", "סגירה")}</button>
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
  <dialog id="menu" aria-label="${t("Main menu", "תפריט ראשי")}" data-lenis-prevent>
    <div class="shell spread">
      ${brand}
      <button class="chip close">${icons.close} ${t("Close", "סגירה")}</button>
    </div>
    <nav class="shell"></nav>
  </dialog>
  <dialog id="request" aria-label="${t("Booking inquiry", "הזמנת הופעה")}" data-lenis-prevent>
    <div class="box">
      <button aria-label="${t("Close", "סגירה")}" class="close"><i>${icons.close}</i></button>
      <form>
        <div class="eye">${t("Booking inquiry", "הזמנת הופעה")}</div>
        <h2>${t("Tell us about your show.", "ספרו לנו על האירוע")}</h2>
        ${epkLink}
        <label>
          ${t("Name", "שם")}
          <input
            name="name" dir="auto"
            maxlength="80"
            required
            placeholder="${t("Your name", "שם מלא")}"
            autocomplete="name"
          />
        </label>
        <label>
          ${t("Email", "דוא״ל")}
          <input
            name="email"
            type="email" dir="ltr"
            maxlength="120"
            required
            placeholder="you@company.com"
            autocomplete="email"
          />
        </label>
        <label>
          ${t("Event", "פרטי האירוע")}
          <textarea
            name="event" dir="auto"
            maxlength="500"
            rows="4"
            required
            placeholder="${t("Date, venue, city and budget", "תאריך, מקום, עיר ותקציב")}"
          ></textarea>
        </label>

        <p>
          ${t("Send via your email app to", "הפנייה תישלח דרך אפליקציית המייל שלכם לכתובת")}
          <a href="mailto:${band.email}">${band.email}</a>.
        </p>
        <div class="row choices">
          <button class="pill" type="submit">
            ${t("Open email", "פתיחת מייל")}<i>${icons.external}</i>
          </button>
          <button type="button" class="pill outline" id="copy">
            ${t("Copy inquiry", "העתקת הפנייה")}
          </button>
        </div>
        <p id="status" role="status"></p>
        <textarea
          id="manual"
          readonly
          hidden
          aria-label="${t("Inquiry to copy", "פנייה להעתקה")}"
        ></textarea>
      </form>
    </div>
  </dialog>
`;

const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  root = document.documentElement,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keep deep links and language switches immediate.
function playIntro() {
  const intro = document.createElement("button");
  intro.id = "intro";
  intro.setAttribute("aria-label", t("Skip intro", "דילוג על הפתיח"));
  intro.innerHTML = '<img src="circle-v02.svg" alt="" draggable="false">';
  const finish = () => {
    intro.remove();
    document.removeEventListener("keydown", onKey);
    clearTimeout(timeout);
  };
  const onKey = (event) => {
    if (event.key === "Escape" || event.key === "Tab") finish();
  };
  const timeout = setTimeout(finish, 4000);
  document.addEventListener("keydown", onKey);
  intro.onclick = finish;
  intro.onanimationend = (event) => {
    if (event.target === intro) finish();
  };
  intro.firstChild.onerror = finish;
  document.body.prepend(intro);
}
if (!reduce && !location.hash && !document.referrer.startsWith(location.origin + "/")) {
  playIntro();
}

// Viewport scaling and scrolling
const language = $("#language");
const alternate = new URL(location.href);
alternate.hash = "";
if (hebrew) alternate.searchParams.delete("lang");
else alternate.searchParams.set("lang", "he");
language.href = alternate.href;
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
  [t("Home", "בית"), "#home"],
  [t("Live", "הופעות"), "#live"],
  [t("Music", "מוזיקה"), "#works"],
  [t("About", "על הלהקה"), "#about"],
  [t("Gallery", "גלריה"), "#gallery"],
  [t("Press & Radio", "עיתונות ורדיו"), "#press"],
  [t("Contact", "יצירת קשר"), ""],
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
  photo.alt = t("Refaim by Daniel Bear, photo ", "רפאים בצילום Daniel Bear, תמונה ") + (current + 1);
  $("#position").textContent = photos[current] + " / " + photos.length;
}
for (const [index, id] of photos.entries()) {
  const button = document.createElement("button");
  button.setAttribute("aria-haspopup", "dialog");
  button.innerHTML = `<img src="gallery/thumb-${id}.jpg" loading="lazy" alt="${t("View Refaim photo ", "הצגת תמונה של רפאים ")}${id}">`;
  button.onclick = () => {
    showPhoto(index);
    openDialog(viewer);
  };
  $("#photos").append(button);
}
const allPhotosLabel = t(`View all ${photos.length} photos`, `לכל ${photos.length} התמונות`);
expand.textContent = allPhotosLabel;
expand.onclick = () => {
  const expanded = $("#photos").classList.toggle("expanded");
  expand.setAttribute("aria-expanded", expanded);
  expand.textContent = expanded ? t("Show less", "הצגת פחות תמונות") : allPhotosLabel;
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
const linerNotes = {
  "olam-ha-tal": t(
    "Released in October 2026, this four-track EP takes its name from a haiku by Japanese poet Kobayashi Issa about the fleeting nature of life.",
    "״עולם הטל״, מיני־אלבום בן ארבעה קטעים, יצא באוקטובר 2026. שמו לקוח משיר הייקו על ארעיות הקיום מאת המשורר היפני קוביאשי איסה."
  ),
  heut: t(
    "Heut takes its title from the Hebrew word for being. The Greek label Sound Effect Records released Refaim’s debut album in 2025.",
    "״היות״, אלבום הבכורה של רפאים, יצא ב־2025 בלייבל היווני Sound Effect Records."
  ),
};
function playRelease(record, track) {
  stopFilm();
  const frame = document.createElement("iframe");
  const [title, start] = track ?? [record.title, 0];
  frame.title = track ? title + t(" on YouTube", " ב־YouTube") : record.title + t(" on Bandcamp", " ב־Bandcamp");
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
  button.setAttribute("aria-label", t("Open " + name + " on YouTube", "פתיחת " + name + " ב־YouTube"));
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
  $("#haiku").hidden = id !== "olam-ha-tal";
  $("#cover").src = id + ".webp";
  $("#cover").alt = t(record.title + " cover artwork", "עטיפת האלבום " + record.title);
  $("#details").innerHTML =
    `<small>${t(record.label, record.label.replace("EP", "מיני־אלבום").replace("LP", "אלבום"))} · ${record.tracks.length} ${t("tracks","קטעים")}</small><h3>${record.title}</h3>
     <p class="sound">${linerNotes[id]}</p>`;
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
  // Sivuv's cover can be black. Use YouTube's mid-clip still first.
  const frames = video.youtube === "9WK80OMeil8"
    ? ["hq2", "hq1", "hq3", "hqdefault"]
    : ["maxresdefault", "hqdefault", "mqdefault"];
  const previews = frames.map(frame => `https://i.ytimg.com/vi/${video.youtube}/${frame}.jpg`);
  previews.push(`https://img.youtube.com/vi/${video.youtube}/hq2.jpg`);

  function loadPoster() {
    const src = previews.shift();
    if (src) poster.src = src;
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
    frame.title = t(video.title, "קליפ של רפאים · " + video.title);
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
      `<div class="spread"><span>${show.date}</span><strong>${show.venue} · ${show.city}</strong>${show.tickets ? `<a href="${show.tickets}">${t("Tickets","כרטיסים")} ↗</a>` : ""}</div>`,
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
}, { rootMargin: "-2px 0px 0px" }).observe($("#home"));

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
    if (el.dataset.release) selectAlbum(el.dataset.release);
    if (location.hash !== hash) history.pushState(null, "", hash);
    goTo(hash, hash === "#home" || reduce || event.detail === 0);
  }
});

// The user's email app sends the inquiry. No form data goes to a server.
function draft() {
  const values = new FormData(form);
  const subject = t("Refaim booking inquiry", "הזמנת הופעה של רפאים");
  const body = [
    t("Hello Refaim,", "שלום רפאים,"),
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
    target.setCustomValidity(blank ? t("Please enter more than spaces.", "יש להזין תוכן מלבד רווחים.") : "");
  }
  statusText.textContent = "";
  $("#manual").hidden = true;
};
form.onsubmit = (e) => {
  e.preventDefault();
  const { subject, body } = draft();
  statusText.textContent =
    t("Send the draft in your email app. If it doesn’t open, copy your inquiry below.", "שלחו את הטיוטה באפליקציית המייל. אם היא לא נפתחת, אפשר להעתיק את הפנייה כאן.");
  location.href = `mailto:${band.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
$("#copy").onclick = async () => {
  if (!form.reportValidity()) return;
  const { subject, body } = draft();
  const content = `${t("To","אל")}: ${band.email}\n${t("Subject","נושא")}: ${subject}\n\n${body}`;
  try {
    await navigator.clipboard.writeText(content);
    statusText.textContent =
      t("Copied. Paste this into your email app and send it to ", "הפנייה הועתקה. הדביקו אותה במייל ושלחו לכתובת ") +
      band.email +
      ".";
  } catch {
    const fallback = $("#manual");
    fallback.value = content;
    fallback.hidden = false;
    fallback.select();
    statusText.textContent =
      t("Copy the selected text and paste it into your email app.", "העתיקו את הטקסט המסומן והדביקו אותו במייל.");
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
