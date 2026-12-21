// Site theme and responsive layout.
const stylesheet = document.createElement("style");
stylesheet.textContent = /* CSS */ `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
:root {
  --ink: #181714;
  --gold: #e4bd81;
  --surface: #fff9eb;
  --accent: #a74123;
  --paper: #f8f6ef;
  --orange: #cf8047;
  --line: #dad6cc;
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
}
@media (min-width: 641px) and (max-width: 1024px) {
  :root {
    font-size: clamp(14px, 2.08vw, 16px);
  }
}
@media (max-width: 640px) {
  :root {
    font-size: clamp(14px, 4.2vw, 17px);
  }
}
body {
  font:
    400 1rem Onest, Heebo,
    sans-serif;
  color: var(--ink);
  background: var(--paper);
  overflow-x: hidden;
}
a,
button {
  color: inherit;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  background: none;
  border: 0;
}
:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 3px;
}
.skip {
  position: fixed;
  top: -5rem;
  left: 1rem;
  background: black;
  color: white;
  padding: 1rem;
  z-index: 60;
}
.skip:focus {
  top: 1rem;
}
svg {
  width: 1em;
  height: 1em;
  flex: none;
  vertical-align: middle;
}
.shell {
  width: 100%;
  max-width: 80rem;
  margin: auto;
  padding-inline: 2rem;
}
.row,
.spread,
.brand,
.pill,
.eye,
.chip {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.spread {
  justify-content: space-between;
}
.brand,
.eye,
.chip,
.pill {
  display: inline-flex;
}
.brand {
  gap: 0.5rem;
}
small,
.chip,
label {
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-weight: 500;
}
.eye {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  gap: 0.5rem;
  font-weight: 600;
}
dialog {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  background: var(--ink);
  color: white;
  border: none;
}
p {
  font-size: 0.875rem;
  line-height: 1.5;
  opacity: 0.7;
}

/* Language switch and Hebrew typesetting */
#language {
  min-width: 4.5rem;
  min-height: 44px;
  display: grid;
  place-items: center;
  position: relative;
  padding-inline: .85rem;
  font-size: .9rem;
  font-weight: 500;
}
#language::before {
  content: "";
  position: absolute;
  inset: 4px 0;
  border: 1px solid #fff8;
  border-radius: 2rem;
  background: #15141233;
  z-index: -1;
}
@media (hover: hover) {
  #language:hover::before { border-color: currentColor; }
}
:lang(he):is(h2, .eye, .chip, small, label, .tagline, #menu nav > *, #statement) {
  letter-spacing: normal !important;
}
html[dir="rtl"] :is(h2, #menu nav > *) { line-height: 1.15; }
html[dir="rtl"] #statement { line-height: 1.6; }
html[dir="rtl"] .watch svg { transform: rotate(135deg); }
html[dir="rtl"] #toTop { right: auto; left: max(1rem, env(safe-area-inset-left)); }
html[dir="rtl"] footer .legal { padding: 2rem 0 0 3.5rem; }
#tracks button span:last-child, a[href^="mailto:"], .legal > span { direction: ltr; unicode-bidi: isolate; }
/* Navigation */
header {
  position: absolute;
  inset: 0 0 auto;
  z-index: 2;
  color: var(--surface);
}
header .shell,
#menu .spread {
  max-width: 98rem;
  padding: 1.25rem 4vw;
}
html:has(#intro) { overflow: hidden; }
#intro {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  touch-action: none;
  background: var(--paper);
  animation: revealSite 3s linear forwards;
}
#intro img {
  width: clamp(112px, 29vmin, 280px);
  transform-origin: 53.4% 48%;
  animation: spinWheel 2.55s .25s cubic-bezier(.55, 0, .86, .12) forwards,
             zoomWheel .65s 2.15s cubic-bezier(.77, 0, .95, .22) forwards;
}
@keyframes spinWheel {
  to { rotate: 9turn; }
}
@keyframes zoomWheel {
  to { scale: 110; }
}
@keyframes revealSite {
  0%, 91% { opacity: 1; }
  100% { opacity: 0; }
}
.brand {
  min-height: 44px;
  vertical-align: middle;
}
.seal {
  width: 2.6rem;
  height: 2.6rem;
}
.brand .wordmark { width: 7.5rem; }
.wordmark { display: block; height: auto; }
header nav.row {
  gap: clamp(1.5rem, 2.7vw, 3.5rem);
  font-size: 0.94rem;
  font-weight: 500;
}
header nav > *,
.chip,
.watch {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
#toggle {
  display: none;
}

/* Floating record, visible once the hero has scrolled away. */
#toTop {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: calc(1rem + env(safe-area-inset-bottom));
  z-index: 5;
  width: 50px;
  height: 50px;
  border: 1px solid #fff6;
  border-radius: 50%;
  background:
    radial-gradient(circle, var(--gold) 44%, transparent 46%),
    repeating-radial-gradient(circle, #191817 0 2px, #393631 2px 3px);
  box-shadow: 0 3px 12px #0004;
  display: grid;
  place-items: center;
  color: var(--ink);
  font-size: 1.25rem;
}
#toTop svg {
  transform: rotate(-90deg);
  transition: transform .18s var(--ease);
}
@media (hover: hover) and (pointer: fine) {
  #toTop:hover svg { transform: translateY(-2px) rotate(-90deg); }
}
footer .legal { padding-right: 3.5rem; }

/* Portrait and wordmark */
.stage {
  isolation: isolate;
  position: relative;
  display: grid;
  align-items: end;
  min-height: clamp(max(34rem, 40vw + 8rem), 100svh, 82vw);
  overflow: hidden;
  background: var(--ink);
}
#portrait,
canvas,
.stage:after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
  pointer-events: none;
  z-index: -3;
}
/* Shift both layers equally to keep faces above the type on short screens. */
@media (min-width: 768px) {
  #portrait,
  canvas {
    --crop: clamp(0px, 47vw + 11rem - 100svh, 6vw);
    top: calc(-1 * var(--crop));
    height: calc(100% + var(--crop));
  }
}
#portrait {
  filter: grayscale(1) sepia(0.13) contrast(1.08);
}
canvas {
  z-index: -2;
}
.stage:after {
  content: "";
  z-index: -1;
  background: linear-gradient(
    #100f0cd9,
    transparent 20%,
    transparent 42%,
    #0c0b09b3 86%,
    #0c0b09da
  );
}
.bill {
  text-align: center;
  color: var(--surface);
  padding-bottom: clamp(1.8rem, 5.5svh, 6rem);
}
h1 .wordmark {
  margin-inline: auto;
  width: min(54vw, 100svh);
  filter: drop-shadow(0 2px 8px #0006);
}
.tagline {
  max-width: 88vw;
  margin: 0 auto 1rem;
  font-size: clamp(.875rem, 1.1vw, 1.0625rem);
  font-weight: 500;
  line-height: 1.45;
  letter-spacing: .025em;
  text-wrap: balance;
  text-shadow: 0 1px 4px #000, 0 0 16px #000c;
}
@media (min-width: 641px) { .tagline .mobile-break { display: none; } }
.bill h1 { margin-bottom: 1.75rem; }
.actions {
  justify-content: center;
  gap: 2rem;
  font-size: 0.94rem;
  font-weight: 500;
}
.watch {
  gap: 0.4rem;
}
.watch svg {
  transform: rotate(45deg);
}
h2 {
  font-size: 3rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.07;
}
.pill {
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 9999px;
  background: var(--ink);
  color: white;
  padding: 0.8rem 1.5rem;
  min-height: 3rem;
  white-space: nowrap;
}
i {
  display: grid;
  place-items: center;
  font-size: 1.1rem;
}
.light {
  background: var(--surface);
  color: var(--ink);
}
.outline {
  background: transparent;
  color: inherit;
  border: 1px solid var(--line);
}
[hidden] {
  display: none !important;
}
#about,
#press,
.record {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 5rem;
}
#about,
#press,
#works,
#live .shell {
  padding-block: 6.5rem;
}
.photo {
  overflow: hidden;

  aspect-ratio: 1152 / 1066;
}
.photo img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  object-position: 36% 50%;
}
#about h2,
.sectionHead h2,
#press h2,
#gallery h2,
footer h2 {
  letter-spacing: -0.052em;
  line-height: 1;
  font-size: clamp(2.4rem, 4.5vw, 4.8rem);
  font-weight: 600;
}
#about h2 {
  margin-top: 1rem;
}
#statement {
  font-size: 1.25rem;
  opacity: 1;
  line-height: 1.5;
  font-weight: 500;
  letter-spacing: -0.01em;
  margin-block: 1rem .75rem;
}
.sound {
  font-size: 1rem;
  line-height: 1.6;
  max-width: 60ch;
  color: #655b4d;
  opacity: 1;
}
#details .sound {
  margin: -.35rem 0 1.25rem;
  font-size: .94rem;
}
#haiku {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-inline-start: 2px solid var(--accent);
  margin-top: 2.25rem;
  padding-inline-start: 1.2rem;
}
#haiku blockquote {
  font-size: clamp(1.05rem, 1.4vw, 1.35rem);
  line-height: 1.4;
  letter-spacing: -.015em;
}
#haiku figcaption {
  padding: 0;
  color: var(--accent);
  font-size: .8rem;
  text-align: end;
}
@media (max-width: 960px) {
  #haiku { flex-direction: column; align-items: start; gap: .55rem; }
}
.discography {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2rem;
  margin-block: 1.75rem;
}
.discography a {
  display: flex;
  align-items: center;
  gap: .7rem;
  min-height: 44px;
  font-weight: 500;
}
.discography img { border-radius: .18rem; }
.discography small {
  display: block;
  color: var(--accent);
  margin-bottom: .15rem;
}
.discography svg { transform: rotate(-45deg); }
[dir="rtl"] .discography svg { transform: rotate(-135deg); }
@media (hover: hover) and (pointer: fine) {
  .discography a:hover { color: var(--accent); }
}
@media (max-width: 480px) {
  .discography { gap: .9rem; justify-content: space-between; }
  .discography a { font-size: .85rem; gap: .45rem; }
  .discography img { width: 2.45rem; height: 2.45rem; }
}
.members {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  padding-block: 1.5rem 2rem;
  border-top: 1px solid var(--line);
}
.members strong {
  font-weight: 500;
}
.members p {
  margin-top: 0.2rem;
}
#about .biography > * + * { margin-block-start: 1em; }
#about blockquote {
  padding-inline-start: 1.25rem;
  border-inline-start: 2px solid var(--gold);
  color: var(--ink);
  font-size: 1.15rem;
}
@media (min-width: 768px) {
  #about .photo {
    position: sticky;
    top: 5vh;
    align-self: start;
    width: 100%;
    max-height: 90vh;
  }
}
#about {
  border-top: 1px solid var(--line);
}
.sectionHead {
  margin-bottom: 3rem;
}
.toggle {
  gap: 1.75rem;
}
.toggle button {
  padding: 0.7rem 0;
  font-weight: 500;
  color: #726f67;
  min-height: 44px;
  border-bottom: 2px solid transparent;
}
.toggle [aria-pressed="true"] {
  color: var(--ink);
  border-color: currentColor;
}
.sleeve {
  position: relative;
  padding-right: 19%;
  isolation: isolate;
}
.sleeve img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  box-shadow: 0 1rem 2rem #2c211933;
  border-radius: 0.2rem;
}
.sleeve:after {
  content: "";
  position: absolute;
  top: 2%;
  right: 0;
  width: 78%;
  aspect-ratio: 1;
  border-radius: 50%;
  z-index: -1;
  background:
    radial-gradient(circle, #d7ae69 22%, transparent 22.2%),
    repeating-radial-gradient(circle, #fff1 0 1px, transparent 1px 3px),
    conic-gradient(
      #100e0b,
      #423a32,
      #100e0b 27%,
      #1b1610,
      #12100d,
      #544a3f,
      #161410 80%,
      #100e0b
    );
  box-shadow: 0 0.65rem 1.2rem #2817063b;
}
.player {
  min-width: 0;
  max-width: 100%;
}
#details small {
  color: #903f1d;
}
#details h3 {
  font-size: 2.25rem;
  font-weight: 500;
  letter-spacing: -0.03em;
  margin: 0.3rem 0 1rem;
}
#tracks button {
  display: grid;
  width: 100%;
  grid-template-columns: auto 1fr auto;
  gap: 0.85rem;
  align-items: center;
  text-align: start;
  min-height: 48px;
  border-top: 1px solid var(--line);
  padding: 0.65rem 0.15rem;
  font-weight: 500;
}
#tracks button:last-child {
  border-bottom: 1px solid var(--line);
}
#tracks button span:last-child {
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  color: #70583f;
}
.trackPlay {
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 2rem;
  height: 2rem;
  background: var(--ink);
  color: var(--gold);
}
#tracks button:focus-visible .trackPlay {
  background: var(--gold);
  color: var(--ink);
}
#openBandcamp {
  display: none;
}
@media (min-width: 768px) and (hover: hover) and (pointer: fine) {
  #openBandcamp {
    display: inline-block;
    margin-top: 1rem;
    font-size: 0.9rem;
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }
}
#listen {
  padding: 0.75rem;
  background: #120d09b8;
  backdrop-filter: blur(10px);
}
#listen section {
  margin: auto;
  width: min(100%, 700px);
  background: var(--ink);
  border-radius: 1.25rem;
  overflow: hidden;
  flex-shrink: 0;
}
#listen .spread,
#listen .row {
  padding: 1rem;
}
#listen h2 {
  font-size: 1.25rem;
}
#listen .row {
  font-size: 0.95rem;
  color: var(--gold);
  gap: 1.5rem;
}
#listen a {
  padding: 0.35rem 0;
}
#media iframe {
  border: 0;
  display: block;
  width: 100%;
}
#media iframe:not([height]) {
  aspect-ratio: 16/9;
  min-height: 200px;
  height: auto;
}
#streaming {
  gap: 1.4rem;
  font-size: 0.9rem;
  font-weight: 500;
  margin-top: 1.25rem;
  flex-wrap: wrap;
}
#streaming svg {
  color: var(--accent);
}
#live,
footer {
  background: var(--ink);
  color: var(--surface);
  border-radius: 0;
  overflow: hidden;
  position: relative;
}
#live small {
  color: var(--gold);
}
.films {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.25rem 1.75rem;
}
.films figure:first-child {
  grid-column: 1/-1;
}
.screen {
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: 0.45rem;
  background: #050403;
}
.screen button,
.screen img,
.screen iframe {
  width: 100%;
  height: 100%;
  display: block;
  position: relative;
  border: 0;
  object-fit: cover;
}
.screen .no-preview {
  background: radial-gradient(circle, #423b2d, var(--ink) 65%);
  border: 1px solid #ffffff26;
}
.screen button:focus-visible {
  outline-offset: -5px;
}
.screen img {
  transition: transform 0.25s var(--ease);
}
.play {
  width: clamp(48px, 5rem, 90px);
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #171310;
  background: var(--gold);
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  font-size: 1.65rem;
}
figcaption {
  padding-top: 1rem;
  font-size: 1.3rem;
}
figcaption small {
  margin-inline-start: 0.7rem;
}
figcaption a {
  font-size: 0.875rem;
}
#dates:not(:empty) {
  margin-bottom: 2rem;
}
#dates > div {
  border-top: 1px solid #fff3;
  padding-block: 1.25rem;
  flex-wrap: wrap;
}
#gallery {
  border-top: 1px solid var(--line);
  padding-block: clamp(3.75rem, 7vw, 6.5rem);
  border-bottom: 1px solid var(--line);
}
#gallery .spread {
  flex-wrap: wrap;
  align-items: baseline;
  color: var(--ink);
}
#gallery span {
  font-size: .875rem;
  color: #625c52;
}
#photos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(.45rem, 1vw, 1rem);
  margin-block: 2rem;
}
#photos:not(.expanded) button:nth-child(n+7) {
  display: none;
}
#photos button {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--line);
}
#photos img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform .25s var(--ease);
}
@media (hover: hover) and (pointer: fine) {
  #photos button:hover img { transform: scale(1.035); }
}
#expand { display: flex; margin: auto; }
#viewer {
  padding: 0 4vw;
  font-size: .875rem;
  color: var(--surface);
}
#viewer .spread { min-height: 3.75rem; }
#viewer img {
  width: 100%;
  height: 0;
  flex: 1;
  object-fit: contain;
  touch-action: pan-y pinch-zoom;
}
#viewer button { min-width: 44px; min-height: 44px; }
#viewer svg { font-size: 1.4rem; }
#previous svg { transform: rotate(180deg); }
@media (max-width: 767px) {
  #photos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  #gallery .spread { flex-direction: column; }
}
#press h2 {
  grid-column: 1 / -1;
}
#press .coverage {
  align-self: start;
  min-width: 0;
}
#press .coverage h3 {
  margin-bottom: 1.25rem;
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}
#press .coverage ul {
  list-style: none;
}
#press .coverage li {
  border-top: 1px solid var(--line);
}
#press .coverage .spread {
  padding-block: 1rem;
}
#press .coverage span {
  color: #70583f;
  font-size: 0.875rem;
  line-height: 1.5;
}
#press .coverage strong {
  display: block;
  color: var(--ink);
  font-size: 1rem;
  font-weight: 500;
}
#press .coverage .replay {
  display: inline-block;
  padding-bottom: 1rem;
  font-size: 0.875rem;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
#press .coverage svg,
#press .coverage a:focus-visible strong {
  color: var(--accent);
}
.choices {
  margin-top: 1rem;
  flex-wrap: wrap;
}
#status:not(:empty) {
  margin-top: 1rem;
}
#request .box {
  background: #fffaf0;
  flex-shrink: 0;
}
#copy {
  border-color: #857761;
}
#menu {
  overflow: auto;
}
#menu nav > * {
  line-height: 1.08;
}
@media (hover: hover) and (pointer: fine) {
  .screen button:hover img {
    transform: scale(1.015);
  }
  .screen button:hover .play {
    transform: scale(1.05);
  }
  #streaming a:hover {
    color: var(--accent);
  }
  figcaption a:hover {
    color: var(--gold);
  }
}
@media (max-width: 1023px) {
  #about,
  #press,
  .record {
    gap: 2.5rem;
  }
  #about,
  #press,
  #works,
  #live .shell {
    padding-block: 4.5rem;
  }
}
@media (max-width: 767px) {
  #about,
  #press,
  .record,
  .films {
    grid-template-columns: minmax(0, 1fr);
  }
  .sectionHead {
    flex-direction: column;
    align-items: start;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  #about,
  #press,
  #works,
  #live .shell {
    padding-block: 3.75rem;
  }
  #statement {
    font-size: 1.1rem;
  }
  .sleeve {
    max-width: 28rem;
  }
  figcaption {
    font-size: 1rem;
  }
  figcaption small {
    display: block;
    margin: 0.3rem 0 0;
  }
  #streaming {
    font-size: 0.8rem;
    gap: 0.9rem;
  }
  .choices {
    gap: 0.5rem;
  }
  .choices .pill {
    font-size: 0.8rem;
    padding-inline: 1rem;
  }
  #live .sectionHead {
    flex-direction: row;
    align-items: center;
  }
}
footer .shell {
  padding-block: 5rem 2rem;
}
.cta {
  border-bottom: 1px solid #fff3;
  padding-bottom: 4rem;
}
.legal {
  padding-top: 2rem;
  font-size: 0.85rem;
  color: #dad6cc;
}
.channels {
  gap: 1.5rem;
  flex-wrap: wrap;
}
dialog {
  opacity: 0;
  transition: opacity 0.14s ease-out;
}
dialog.open {
  opacity: 1;
  transition-duration: 0.2s;
}
dialog[open] {
  display: flex;
  flex-direction: column;
}
dialog::backdrop {
  background: transparent;
}
#menu nav {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
}
#menu nav > * {
  text-align: start;
  font-size: min(3.5rem, 9vw, 8vh);
  letter-spacing: -0.04em;
  font-weight: 600;
  padding: 0.65rem 0;
}
#request {
  background: #1115;
  backdrop-filter: blur(16px);
  padding: 1rem;
  color: #111;
}
.box {
  margin: auto;
  width: 100%;
  max-width: 32rem;
  border-radius: 2rem;
  padding: 2rem;
  position: relative;
  box-shadow: 0 2rem 5rem #0002;
}
dialog .box,
#listen section {
  transform: scale(0.97);
  transition: transform 0.14s var(--ease);
}
dialog.open .box,
#listen.open section {
  transform: none;
  transition-duration: 0.2s;
}
.box > button {
  position: absolute;
  inset-inline-end: 1rem;
  top: 1rem;
}
.box .close i {
  width: 44px;
  height: 44px;
}
.box h2 {
  font-size: 1.875rem;
  margin: 0.5rem 0 1.5rem;
}
label {
  display: block;
  color: #666;
  margin: 1rem 0;
}
input,
textarea {
  display: block;
  font:
    400 0.875rem Onest, Heebo,
    sans-serif;
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--line);
  background: #f1f0ee80;
  border-radius: 0.875rem;
  margin-top: 0.4rem;
  resize: none;
}
input:focus,
textarea:focus {
  background: white;
  border-color: #999;
}
form p {
  font-size: 0.75rem;
}
.box a {
  text-decoration: underline;
}
/* Local press kit downloads */
.booking-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex: none;
}
.epk {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  min-height: 44px;
  color: var(--accent);
  font-size: .92rem;
  font-weight: 500;
  white-space: nowrap;
}
.epk svg { font-size: 1.2em; }
.epk bdi {
  border: 1px solid currentColor;
  border-radius: .3rem;
  padding: .12rem .32rem;
  font-size: .68rem;
  letter-spacing: .04em;
}
.booking-actions .epk { color: var(--gold); }
#about .epk {
  width: 100%;
  border-top: 1px solid var(--line);
  padding-top: 1rem;
}
#about .epk bdi { margin-inline-start: auto; }
.box a.epk { text-decoration: none; }
.box h2:has(+ .epk) { margin-bottom: .25rem; }
.box .epk + label { margin-top: .5rem; }
@media (hover: hover) {
  .epk:hover span { text-decoration: underline; text-underline-offset: .22em; }
}
@media (max-width: 600px), (min-width: 1024px) and (max-width: 1320px) {
  .booking-actions { flex-direction: column; gap: .3rem; }
  footer .booking-actions { align-items: start; }
  #live .sectionHead { gap: .5rem; align-items: baseline; }
}
@media (max-width: 375px) {
  #live .sectionHead h2 { font-size: 2rem; }
  .booking-actions .epk { font-size: .83rem; }
}
/* Pointer feedback */
.pill,
.chip,
.watch,
.toggle button,
.play,
.trackPlay,
.box .close {
  transition:
    transform 0.15s var(--ease),
    opacity 0.15s;
}
.pill:active,
.chip:active,
.watch:active,
.toggle button:active,
.screen button:active .play,
#tracks button:active .trackPlay,
.box .close:active {
  transform: scale(0.97);
}
@media (hover: hover) and (pointer: fine) {
  header nav > *:hover,
  .legal a:hover,
  #menu nav > *:hover,
  .watch:hover,
  .chip:hover {
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
  .pill:hover {
    opacity: 0.87;
  }
  #tracks button:hover .trackPlay {
    background: var(--gold);
    color: var(--ink);
  }
  #press .coverage a:hover strong,
  .toggle button:hover {
    color: var(--accent);
  }
}
@media (max-width: 1023px) {
  .cta {
    flex-direction: column;
    align-items: start;
    gap: 2rem;
  }
  .legal {
    flex-wrap: wrap;
    gap: 1.75rem;
  }
  .channels {
    order: -1;
    width: 100%;
  }
}
@media (max-width: 960px) {
  header nav.row {
    display: none;
  }
  #toggle {
    display: inline-flex;
  }
}
@media (max-width: 767px) {
  header .shell,
  #menu .spread {
    padding: 1rem 1.25rem;
  }
  .shell {
    padding-inline: 1.25rem;
  }
  .brand .wordmark { width: min(27vw, 7rem); }
  .seal {
    width: 2.15rem;
    height: 2.15rem;
  }
  .stage {
    min-height: calc(70vw + 15rem);
  }
  #portrait,
  canvas {
    height: 75vw;
    top: 4rem;
  }
  .stage:after {
    background: linear-gradient(
      var(--ink) 4rem,
      transparent calc(4rem + 12vw),
      transparent 47vw,
      var(--ink) calc(4rem + 74vw)
    );
  }
  h1 .wordmark { width: 82vw; }
  .bill {
    padding-bottom: 3rem;
  }
  .bill h1 { margin-bottom: 1.65rem; }
  .actions {
    gap: 1.6rem;
    font-size: 0.9rem;
  }
  .channels {
    column-gap: 1.2rem;
    row-gap: 0.9rem;
  }
  footer .shell {
    padding-block: 3.75rem 2rem;
  }
  .cta {
    padding-bottom: 2.75rem;
  }
  .box h2 {
    font-size: 1.5rem;
  }
  .box {
    padding: 1.5rem;
    margin: auto auto 0;
  }
  .pill {
    font-size: 0.86rem;
    padding-inline: 1.25rem;
  }
  input,
  textarea {
    font-size: 16px;
  }
}
@media (min-width: 961px) and (max-width: 1050px) {
  header nav.row { gap: 1.5vw; font-size: .875rem; }
  header .shell { padding-inline: 2vw; }
}
@media (max-width: 400px) {
  header .tools { gap: .45rem; }
  header .shell { gap: .375rem; padding-inline: 1rem; }
}

.keyboard * {
  transition: none !important;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
`;
document.head.append(stylesheet);
