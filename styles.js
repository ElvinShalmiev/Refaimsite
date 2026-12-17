// Site theme and responsive layout.
const stylesheet = document.createElement("style");
stylesheet.textContent = /* CSS */ `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
:root {
  --ink: #18140f;
  --gold: #f0c77d;
  --surface: #fff8e7;
  --accent: #b15f2c;
  --orange: #cf8047;
  --line: #d3c6ac;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
}
@media (min-width:641px) and (max-width:1024px) {
  :root { font-size: clamp(14px, 2.08vw, 16px); }
}
@media (max-width:640px) {
  :root { font-size: clamp(14px, 4.2vw, 17px); }
}
body {
  font:
    400 1rem Onest,
    sans-serif;
  color: #111;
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
  max-width: 88rem;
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
  font-weight: 600;
  font-size: 1.125rem;
  gap: 0.5rem;
  letter-spacing: -0.01em;
}
small,
.micro,
.chip,
label {
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-weight: 500;
}
.eye {
  font-size: 0.875rem;
  gap: 0.5rem;
  font-weight: 500;
}
.eye:before {
  content: "";
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 100%;
  background: currentColor;
  opacity: 0.65;
}
#loader,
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
#loader {
  z-index: 120;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  border-radius: 0 0 2rem 2rem;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
#loader > div {
  text-align: center;
  transition: 0.4s;
}
#loader.exit {
  transform: translateY(-100%);
}
#loader.exit > div {
  opacity: 0;
  translate: 0 -12px;
}
#loader .brand,
#loader svg {
  font-size: 1.875rem;
}
p {
  font-size: 0.875rem;
  line-height: 1.5;
  opacity: 0.7;
}
#loader p {
  margin-top: 1.25rem;
  opacity: 0.55;
}
.progress {
  width: min(22rem, 72vw);
  border-top: 1px solid #fff3;
  color: #fff8;
  padding-top: 0.75rem;
  position: relative;
}
.progress b {
  position: absolute;
  top: -1px;
  height: 1px;
  background: var(--orange);
  transition: width 0.1s ease-out;
}
output {
  font-variant-numeric: tabular-nums;
  color: #fffc;
}
header {
  position: absolute;
  top: 0;
  inset-inline: 0;
  z-index: 50;
  color: white;
}
header .shell,
#menu .shell {
  padding-block: 1.5rem;
}
header nav {
  gap: 2rem;
  font-size: 0.875rem;
  font-weight: 500;
}
header nav > * {
  opacity: 0.85;
}
.chip {
  border: 1px solid #ffffff47;
  border-radius: 0.875rem;
  padding: 0.5rem 1rem;
  background: #1112;
  backdrop-filter: blur(6px);
  gap: 0.5rem;
}
.clock {
  text-transform: none;
  letter-spacing: 0;
  padding-inline: 0.75rem;
  gap: 0.75rem;
}
.clock span {
  opacity: 0.65;
}
time {
  font-variant-numeric: tabular-nums;
}
#home {
  overflow: hidden;
  border-radius: 0 0 2rem 2rem;
  position: relative;
  isolation: isolate;
  color: white;
  background: #262119;
}
#home > img,
canvas,
#home:after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
  pointer-events: none;
  z-index: -3;
}
canvas {
  z-index: -2;
}
#home:after {
  content: "";
  z-index: -1;
  background:
    linear-gradient(
      #09070499,
      transparent 22%,
      #08060428 38%,
      #100e08a6 75%,
      #0a0907bf
    ),
    linear-gradient(90deg, #130e0959, transparent 55%);
}
.hero {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 2.5rem;
  align-items: end;
  min-height: max(44rem, calc(100svh - 3.5rem));
  padding-block: 12rem 15rem;
}
.left,
.right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.75rem;
}
.right {
  align-items: end;
  gap: 1.5rem;
}
.left .eye:before,
form .eye:before {
  background: var(--orange);
  opacity: 1;
}
h1,
h2 {
  font-size: 3rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.07;
}
h1,
footer h2 {
  font-size: 3.75rem;
  line-height: 0.98;
}
.clip {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}
[data-r],
.clip > span,
.word {
  display: block;
  opacity: 0;
  transform: translateY(var(--y, 16px)) scale(var(--s, 1));
  transition:
    opacity 0.8s var(--ease) var(--d, 0ms),
    transform 0.8s var(--ease) var(--d, 0ms);
}
.clip > span {
  --y: 100%;
  transition-duration: 0.9s;
  transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
}
.word {
  display: inline-block;
  --y: 24px;
  transition-duration: 0.7s;
  transition-timing-function: cubic-bezier(0.165, 0.84, 0.44, 1);
}
.show[data-r],
.show.clip > span,
.show.word {
  opacity: 1;
  transform: none;
}
.pill {
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 9999px;
  background: var(--ink);
  color: white;
  padding: 0.375rem 0.375rem 0.375rem 1.5rem;
  white-space: nowrap;
}
i {
  display: grid;
  place-items: center;
  background: white;
  color: #111;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  font-size: 1rem;
  flex: none;
}
.light {
  background: var(--surface);
  color: #111;
}
.light i,
.outline i {
  background: var(--ink);
  color: white;
}
.outline {
  background: transparent;
  border: 1px solid var(--line);
  color: inherit;
}
.plain {
  padding: 0.875rem 1.75rem;
}
.mark {
  position: absolute;
  inset-inline: 0;
  bottom: 4.3rem;
  text-align: center;
  font-size: 13rem;
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.052em;
  color: #fff7;
  pointer-events: none;
  user-select: none;
}
.bar {
  border-top: 1px solid #fff3;
  padding-block: 1.25rem;
  color: #fffc;
  letter-spacing: 0.025em;
}
.deck {
  width: 19rem;
  padding: 0.5rem;
  background: #ffffffda;
  color: #111;
  border-radius: 1.25rem;
  backdrop-filter: blur(12px);
  gap: 0.5rem;
  box-shadow: 0 0 0 1px #fff7;
  cursor: pointer;
}
.deck img {
  width: 6rem;
  height: 6rem;
  object-fit: cover;
  border-radius: 0.875rem;
}
.info {
  flex: 1;
  background: #f1f0eebd;
  border-radius: 0.875rem;
  padding: 0.65rem 0.75rem;
  height: 6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.info small {
  font-size: 0.65rem;
  color: #666;
}
.info strong {
  display: block;
  font-weight: 500;
  font-size: 0.95rem;
}
.info button {
  background: white;
  border-radius: 50%;
  width: 1.75rem;
  height: 1.75rem;
}
.info button:first-child {
  rotate: 180deg;
}
.info .row {
  gap: 0.25rem;
}
.dots b {
  width: 0.375rem;
  height: 0.25rem;
  background: #1113;
  border-radius: 2rem;
  transition: 0.3s;
}
.dots .active {
  width: 1rem;
  background: #111b;
}
.channels {
  font-size: 0.8rem;
  gap: 1rem;
}
.channels a {
  opacity: 0.85;
}
body {
  background: #f6f1e5;
  color: var(--ink);
}
[hidden] {
  display: none !important;
}
.brand {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 700;
  color: var(--surface);
}
.seal {
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #eac78e77;
}
.seal img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.65);
}
#loader .seal {
  width: 4rem;
  height: 4rem;
}
#home:before,
#live:before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.075;
  z-index: 0;
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' width='160' height='160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23g)' d='M0 0h160v160H0z'/%3E%3C/svg%3E");
}
#home:before {
  z-index: -1;
}
h1 {
  color: #fff9e9;
  text-shadow: 0 0.1em 0.5em #100c0680;
}
#home .mark {
  color: #f4dcb493;
  letter-spacing: -0.03em;
}
#home .light,
#live .light {
  background: var(--gold);
}
.deck {
  background: #f8f2e8e8;
}
.info {
  background: #fff9edbd;
}
.info button {
  width: 2rem;
  height: 2rem;
}
.info small {
  color: #62533e;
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
  border-radius: 50% 50% 1.5rem 1.5rem;
  aspect-ratio: 1.18;
}
.photo img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  object-position: 50% 66%;
}
#statement {
  font-size: 1.875rem;
  line-height: 1.35;
  font-weight: 500;
  letter-spacing: -0.01em;
  margin-block: 1rem 2rem;
}
.muted {
  color: #746047;
}
.members {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  padding-block: 1.5rem 2rem;
  border-top: 1px solid var(--line);
}
.members strong,
.downloads strong {
  font-weight: 500;
}
.members p {
  margin-top: 0.2rem;
}
#works {
  border-top: 1px solid var(--line);
}
.sectionHead {
  margin-bottom: 3rem;
}
.sectionHead h2,
#press h2 {
  margin-top: 0.7rem;
}
.toggle {
  border: 1px solid var(--line);
  padding: 0.35rem;
  border-radius: 4rem;
  gap: 0.25rem;
}
.toggle button {
  border-radius: 4rem;
  padding: 0.8rem 1.5rem;
  font-weight: 500;
  font-size: 0.95rem;
}
.toggle [aria-pressed="true"] {
  background: var(--ink);
  color: var(--surface);
}
.record[data-r] {
  display: grid;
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
  gap: .85rem;
  align-items: center;
  text-align: left;
  min-height: 48px;
  border-top: 1px solid var(--line);
  padding: .65rem .15rem;
  font-weight: 500;
}
#tracks button:last-child { border-bottom: 1px solid var(--line); }
#tracks button span:last-child {
  font-size: .85rem;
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
#tracks button:is(:hover, :focus-visible) .trackPlay {
  background: var(--gold);
  color: var(--ink);
}
#openBandcamp { display: none; }
@media (min-width: 768px) and (hover: hover) and (pointer: fine) {
  #openBandcamp {
    display: inline-block;
    margin-top: 1rem;
    font-size: .9rem;
    text-decoration: underline;
    text-underline-offset: .2rem;
  }
}
#listen {
  padding: .75rem;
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
#listen .spread, #listen .row { padding: 1rem; }
#listen h2 { font-size: 1.25rem; }
#listen .row { font-size: .95rem; color: var(--gold); gap: 1.5rem; }
#listen a { padding: .35rem 0; }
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
#streaming svg,
.eye:before {
  color: var(--accent);
}
#live,
footer {
  background: var(--ink);
  color: var(--surface);
  border-radius: 2rem;
  overflow: hidden;
  position: relative;
}
#live .shell {
  position: relative;
}
#live .eye,
#live small,
footer small {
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
  border-radius: 1.25rem;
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
.screen button:focus-visible {
  outline-offset: -5px;
}
.screen img {
  transition: transform 0.8s var(--ease);
  filter: sepia(0.26);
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
  transition: 0.35s;
}
figcaption {
  padding-top: 1rem;
  font-size: 1.3rem;
}
figcaption small {
  margin-left: 0.7rem;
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
#press p {
  max-width: 34ch;
  margin-block: 1rem 1.75rem;
  font-size: 1rem;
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
#press .coverage a:is(:hover, :focus-visible) strong {
  color: var(--accent);
}
.downloads a {
  padding: 1rem 0;
  border-top: 1px solid var(--line);
}
.downloads strong {
  flex: 1;
}
.downloads img,
.print {
  display: grid;
  place-items: center;
  width: 4rem;
  height: 4rem;
  border-radius: 0.65rem;
  object-fit: cover;
  background: var(--ink);
  color: var(--gold);
  font:
    2rem Georgia,
    serif;
}
.downloads i {
  transform: rotate(90deg);
  background: var(--ink);
  color: var(--surface);
}
.cols {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3rem;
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
    transform: scale(1.04);
  }
  .screen button:hover .play {
    scale: 1.1;
  }
  .downloads a:hover,
  #streaming a:hover {
    color: var(--accent);
  }
  .downloads a:hover i {
    translate: 0 3px;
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
    font-size: 1.5rem;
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
  .choices .pill:first-child {
    padding-right: 0.375rem;
  }
}
footer {
  position: relative;
  border-radius: 2rem 2rem 0 0;
}
footer .shell {
  position: relative;
  padding-block: 6rem 2.5rem;
  z-index: 2;
}
footer .mark {
  bottom: -1.5rem;
  color: #ffffff0d;
}
.cta {
  align-items: end;
  border-bottom: 1px solid #fff2;
  padding-bottom: 4rem;
}
.cols {
  padding-block: 4rem;
  font-size: 0.875rem;
}
.cols > div {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 0.85rem;
}
.cols small {
  opacity: 0.45;
}
.cols a,
.cols button,
.legal {
  opacity: 0.7;
}
.legal {
  border-top: 1px solid #fff2;
  padding-top: 2rem;
  font-size: 0.75rem;
}
dialog {
  opacity: 0;
  transition: opacity 0.3s;
}
dialog.open {
  opacity: 1;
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
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: min(3.75rem, 9vh);
  font-weight: 600;
  padding: 0.5rem 0;
  opacity: 0;
  translate: 0 1rem;
  transition: 0.5s ease-out var(--delay);
}
#menu.open nav > * {
  opacity: 1;
  translate: 0;
  color: #fffb;
}
#menu nav span {
  font-size: 1rem;
  color: #fff5;
}
#request {
  background: #1115;
  backdrop-filter: blur(16px);
  padding: 1rem;
  color: #111;
}
.box {
  margin: auto;
  background: white;
  width: 100%;
  max-width: 32rem;
  border-radius: 2rem;
  padding: 2rem;
  position: relative;
  transform: translateY(28px);
  transition: 0.35s var(--ease);
  box-shadow: 0 2rem 5rem #0002;
}
.open .box {
  transform: none;
}
.box > button {
  position: absolute;
  right: 1rem;
  top: 1rem;
}
.box i {
  background: var(--surface);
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
    400 0.875rem Onest,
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
a,
button,
i,
.pill svg {
  transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@media (hover: hover) and (pointer: fine) {
  .pill:hover,
  .brand:hover,
  .chip:hover {
    scale: 1.04;
  }
  .pill:hover svg {
    translate: 2px -2px;
  }
  header nav > *:hover,
  .channels a:hover {
    translate: 0 -2px;
    opacity: 1;
  }
  .cols a:hover,
  .cols button:hover {
    translate: 4px;
    opacity: 1;
  }
  #menu.open nav > *:hover {
    color: white;
  }
  #menu nav > *:hover span {
    color: var(--orange);
  }
}
@media (max-width: 1023px) {
  header nav.row {
    display: none;
  }
  .hero {
    min-height: max(50rem, calc(100svh - 3.5rem));
  }
  .cols {
    grid-template-columns: 1fr 1fr;
  }
  .cta {
    flex-direction: column;
    align-items: start;
    gap: 2rem;
  }
}
@media (max-width: 767px) {
  .mark { font-size: 10rem; }
  .clock {
    display: none;
  }

  h1,
  footer h2 {
    font-size: 3rem;
  }
}
@media (max-width: 640px) {
  .shell {
    padding-inline: 1.25rem;
  }
  header .shell {
    padding-block: 1.25rem;
  }
  .chip span,
  .bar > span:nth-child(2),
  .channels {
    display: none;
  }
  .hero {
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: end;
    min-height: max(43rem, calc(100svh - 3.5rem));
    padding-block: 17rem 6.5rem;
    gap: 1.5rem;
  }
  #home > img,
  canvas {
    height: min(45%, 94vw);
    object-position: 50% 0;
  }
  #home:after {
    background: linear-gradient(
      #0007,
      transparent 16%,
      transparent 22%,
      #16130f min(44%, 94vw)
    );
  }
  .left {
    gap: 1.1rem;
  }
  .mark {
    font-size: 5.4rem;
    bottom: 3.7rem;
  }
  .bar {
    font-size: 0.62rem;
  }
  .right,
  .right > div:first-child,
  .deck {
    width: 100%;
  }
  .deck img,
  .info {
    height: 5rem;
  }
  .deck img {
    width: 5rem;
  }
  .info {
    padding: 0.4rem 0.65rem;
  }
  h1,
  h2,
  footer h2,
  #menu nav > * {
    font-size: 2.25rem;
  }
  .legal {
    flex-direction: column;
  }
  .cols {
    grid-template-columns: 1fr;
  }
  .box h2 {
    font-size: 1.5rem;
  }
  .box {
    padding: 1.5rem;
    margin: auto auto 0;
  }
  .pill {
    font-size: 0.81rem;
  }
  .plain {
    padding-inline: 1.3rem;
  }
  input,
  textarea {
    font-size: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
`;
document.head.append(stylesheet);
