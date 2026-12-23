"use strict";
/* Connects the wheel to the Refaimsite page (checked with commit d541efe). Load after app.js.
   It takes over #works and keeps two existing functions working:
   selectAlbum, used by the release links in About, and stopFilm, used by the videos. */
{
  const pageStopFilm = window.stopFilm;
  const section = document.querySelector("#works");
  section.classList.remove("shell");
  const wheel = RefaimWheel.mount(section, { band, onPlay: () => pageStopFilm?.() });
  window.selectAlbum = wheel.open;
  window.stopFilm = () => { pageStopFilm?.(); wheel.close(); };
}
