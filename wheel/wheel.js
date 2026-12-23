"use strict";
/* REFAIM wheel: fourteen signs from the Olam Ha Tal cover, one per track plus the live session.
   RefaimWheel.mount(element, { band, hebrew, base, onPlay }) fills the element and returns { open, close }.
   Track order in band.releases sets the order of the signs. */
const RefaimWheel = {
  mount(host, { band, hebrew = document.documentElement.lang === "he", base = "wheel/", onPlay = () => {} }) {
    const t = (en, he) => (hebrew ? he : en);
    const $ = (s) => host.querySelector(s);
    const all = (s) => [...host.querySelectorAll(s)];
    const escape = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const clock = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    const kind = (r) => t(r.label, r.label.replace("EP", "מיני־אלבום").replace("LP", "אלבום"));
    const notes = {
      "olam-ha-tal": t(
        "Released in October 2026, this four-track EP takes its name from a haiku by Japanese poet Kobayashi Issa about the fleeting nature of life.",
        "״עולם הטל״, מיני־אלבום בן ארבעה קטעים, יצא באוקטובר 2026. שמו לקוח משיר הייקו על ארעיות הקיום מאת המשורר היפני קוביאשי איסה."),
      heut: t(
        "Heut takes its title from the Hebrew word for being. The Greek label Sound Effect Records released Refaim’s debut album in 2025.",
        "״היות״, אלבום הבכורה של רפאים, יצא ב־2025 בלייבל היווני Sound Effect Records."),
    };

    // One stop per track, then the live session.
    const stops = band.releases.flatMap((record) =>
      record.tracks.map(([title, start], n) => ({
        title, start, record, video: record.video,
        time: clock((record.tracks[n + 1]?.[1] ?? record.duration) - start),
      })));
    const live = band.videos[0];
    stops.push({ title: live.title, start: 0, video: live.youtube });
    const step = 360 / stops.length;

    host.classList.add("rw");
    host.innerHTML = `
      <div class="rw-head">
        <h2 class="rw-title">${t("Music", "מוזיקה")}</h2>
        <div class="rw-tabs" role="group" aria-label="${t("Choose a release", "בחירת אלבום")}">
          ${band.releases.map((r) => `<button data-release="${r.id}"><img src="${base}${r.id}.webp" width="56" height="56" loading="lazy" alt="">
            <span><bdi>${escape(r.title)}</bdi><small>${escape(kind(r))}</small></span></button>`).join("")}
        </div>
      </div>
      <div class="rw-deck">
        <div class="rw-table">
          <div class="rw-wheel" style="--n:${stops.length}">
            <img class="rw-disc" src="${base}disc.webp" loading="lazy" alt="" draggable="false">
            <div class="rw-ring" role="group" aria-label="${t("Choose a track. Arrow keys turn the wheel.", "בחירת קטע. מקשי החצים מסובבים את הגלגל.")}">
              ${stops.map((s, i) => `<button style="--i:${i}" aria-label="${escape(s.title)}"><span class="rw-sign"></span></button>`).join("")}
            </div>
            <button class="rw-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18l14-9z" fill="currentColor"/></svg></button>
          </div>
          <div class="rw-now" aria-live="polite"><strong><bdi></bdi></strong><span></span></div>
        </div>
        <div>${band.releases.map((r) => `<article data-record="${r.id}" aria-label="${escape(r.title)}">
          ${notes[r.id] ? `<p class="rw-note">${notes[r.id]}</p>` : ""}
          <ol>${stops.map((s, i) => s.record !== r ? "" : `<li><button data-stop="${i}"><span class="rw-sign" style="--i:${i}"></span><bdi>${escape(s.title)}</bdi><time>${s.time}</time></button></li>`).join("")}</ol>
          <p class="rw-links"><a href="${r.url}">Bandcamp</a><a href="${band.spotify}">Spotify</a><a href="${r.apple}">Apple Music</a>
            <button data-bandcamp="${r.id}">${t("Bandcamp player", "נגן Bandcamp")}</button></p>
        </article>`).join("")}</div>
      </div>
      <aside class="rw-dock" aria-label="${t("Player", "נגן")}" hidden>
        <div class="rw-screen"></div>
        <div class="rw-bar"><strong><bdi></bdi></strong><a target="_blank" rel="noopener"></a><button>${t("Close", "סגירה")}</button></div>
      </aside>`;

    const wheel = $(".rw-wheel"), signs = all(".rw-ring button"), dock = $(".rw-dock");
    let current = -1, turn = 0, shown, opener;

    function setTurn(degrees) {
      turn = degrees;
      wheel.style.setProperty("--turn", turn + "deg");
    }
    function select(i) {
      i = (i + stops.length) % stops.length;
      // Take the shorter way round to bring the sign to the top.
      const target = -i * step;
      setTurn(target + 360 * Math.round((turn - target) / 360));
      if (i === current) return;
      current = i;
      const stop = stops[i];
      // The live session belongs to no release, so the last one stays open.
      shown = stop.record ?? shown;
      signs.forEach((sign, n) => {
        sign.setAttribute("aria-pressed", n === i);
        sign.classList.toggle("kin", stops[n].record === shown);
        sign.tabIndex = n === i ? 0 : -1;
      });
      for (const tab of all("[data-release]")) tab.setAttribute("aria-pressed", tab.dataset.release === shown.id);
      for (const record of all("[data-record]")) record.hidden = record.dataset.record !== shown.id;
      for (const row of all("[data-stop]")) row.classList.toggle("at", +row.dataset.stop === i);
      $(".rw-now bdi").textContent = stop.title;
      $(".rw-now span").textContent = stop.record ? stop.time : t("Live session on video", "הופעה מצולמת");
      $(".rw-play").setAttribute("aria-label", t("Play ", "ניגון ") + stop.title);
    }
    const open = (id) => select(Math.max(0, stops.findIndex(({ record }) => record?.id === id)));

    // Players load only after a click, one at a time.
    function show(src, title, [label, url], from, height) {
      onPlay();
      opener = from;
      const frame = document.createElement("iframe");
      frame.title = title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      if (height) frame.style.cssText = `aspect-ratio: auto; height: ${height}px`;
      frame.src = src;
      $(".rw-screen").replaceChildren(frame);
      $(".rw-bar bdi").textContent = title;
      Object.assign($(".rw-bar a"), { textContent: label, href: url });
      dock.hidden = false;
    }
    function mark(i) {
      host.classList.toggle("rw-playing", i >= 0);
      for (const row of all("[data-stop]")) row.setAttribute("aria-current", +row.dataset.stop === i);
    }
    function play(i, from) {
      select(i);
      const { title, video, start } = stops[i];
      show(`https://www.youtube-nocookie.com/embed/${video}?start=${start}&autoplay=1&playsinline=1&rel=0`, title,
        ["YouTube", `https://www.youtube.com/watch?v=${video}&t=${start}s`], from);
      mark(i);
    }
    function playBandcamp(record, from) {
      show(`https://bandcamp.com/EmbeddedPlayer/album=${record.album}/size=large/bgcol=1d1709/linkcol=f3e5b8/artwork=small/tracklist=true/transparent=true/`,
        record.title, ["Bandcamp", record.url], from, 150 + record.tracks.length * 33);
      mark(-1);
    }
    function close() {
      if (dock.hidden) return;
      $(".rw-screen").replaceChildren();
      dock.hidden = true;
      mark(-1);
    }

    signs.forEach((sign, i) => { sign.onclick = () => select(i); });
    for (const tab of all("[data-release]")) tab.onclick = () => open(tab.dataset.release);
    for (const row of all("[data-stop]")) row.onclick = () => play(+row.dataset.stop, row);
    for (const button of all("[data-bandcamp]"))
      button.onclick = () => playBandcamp(band.releases.find(({ id }) => id === button.dataset.bandcamp), button);
    $(".rw-play").onclick = (event) => play(current, event.currentTarget);
    $(".rw-bar button").onclick = () => { close(); opener?.focus({ preventScroll: true }); };
    addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !dock.hidden && !document.querySelector("dialog[open]")) $(".rw-bar button").click();
    });
    $(".rw-ring").onkeydown = (event) => {
      const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!move) return;
      event.preventDefault();
      select(current + move);
      signs[current].focus();
    };

    // Drag to turn. The nearest sign settles at the top on release.
    let hold = null, dragged = false;
    const angle = (event) => {
      const box = wheel.getBoundingClientRect();
      return (Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2) * 180) / Math.PI;
    };
    wheel.onpointerdown = (event) => {
      if (event.button) return;
      dragged = false;
      hold = { id: event.pointerId, x: event.clientX, y: event.clientY, last: angle(event) };
    };
    wheel.onpointermove = (event) => {
      if (hold?.id !== event.pointerId) return;
      if (!dragged) {
        if (Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < 8) return;
        dragged = true;
        wheel.setPointerCapture(event.pointerId);
        wheel.classList.add("held");
      }
      const now = angle(event);
      setTurn(turn + ((now - hold.last + 540) % 360) - 180);
      hold.last = now;
    };
    wheel.onpointerup = wheel.onpointercancel = () => {
      hold = null;
      if (!dragged) return;
      wheel.classList.remove("held");
      select(((Math.round(-turn / step) % stops.length) + stops.length) % stops.length);
    };
    wheel.addEventListener("click", (event) => {
      // The click that ends a drag must not press the sign or Play under the pointer.
      if (dragged && event.detail) event.stopPropagation();
      dragged = false;
    }, true);

    // Settle the wheel into place when it first comes into view.
    select(0);
    setTurn(-120);
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (turn === -120) setTurn(-current * step);
    }, { threshold: .4 }).observe(wheel);

    return { open, close };
  },
};
