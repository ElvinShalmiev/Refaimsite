// Site theme and responsive layout.
const stylesheet = document.createElement("style");
stylesheet.textContent = /* CSS */ `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
:root {
  --ink: #0a0a0a;
  --surface: #f1f0ee;
  --accent: #b15f2c;
  --orange: #cf8047;
  --line: #e6e5e2;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
}
@media (max-width: 1920px) {
  html {
    font-size: 0.833333vw;
  }
}
@media (max-width: 1440px) {
  html {
    font-size: 1.111111vw;
  }
}
@media (max-width: 1024px) {
  html {
    font-size: 1.5625vw;
  }
}
@media (max-width: 640px) {
  html {
    font-size: 4.444444vw;
  }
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
.brand svg {
  color: var(--orange);
  font-size: 1.25rem;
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
.outline i,
.service i {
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
#about,
.cols,
.cards,
.numbers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}
#about,
#services {
  padding-block: 7rem;
}
#about {
  align-items: center;
}
.globe {
  position: relative;
  min-height: 20rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
}
.globe > svg {
  position: absolute;
  font-size: 20rem;
  left: -1.5rem;
  color: #1111;
  z-index: -1;
}
.globe p {
  max-width: 15rem;
}
.globe p svg {
  font-size: 1.5rem;
}
#statement {
  font-size: 1.875rem;
  line-height: 1.35;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.muted {
  color: #8d8d8d;
}
.social {
  margin-top: 2.5rem;
  border-top: 1px solid var(--line);
  padding-top: 1.5rem;
}
.social .row {
  margin-top: 0.5rem;
  gap: 0.5rem;
}
.social a:not(.pill) {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  background: var(--surface);
  border-radius: 50%;
  font-size: 1.15rem;
}
.social a:first-child:not(.pill) {
  background: var(--accent);
  color: white;
}
.band {
  display: flex;
  gap: 1rem;
  padding-block: 2.5rem;
}
.band > div {
  flex: 1;
}
.band b {
  display: grid;
  place-items: center;
  height: 10rem;
  border-radius: 9999px;
  background: var(--surface);
  font-size: 2.25rem;
  font-weight: 500;
}
.band div:nth-child(2) b {
  background: linear-gradient(135deg, #cf8047, #97501f);
  color: white;
}
.band div:nth-child(3) b {
  background: var(--ink);
  color: white;
  font-size: 3rem;
}
.band div:last-child b {
  opacity: 0.5;
}
#works {
  text-align: center;
  padding-block: 2.5rem 7rem;
}
#works > .eye {
  border-radius: 99rem;
  border: 1px solid var(--line);
  padding: 0.375rem 1rem;
  display: inline-flex;
}
#works h2,
#services h2 {
  margin: 1.25rem 0 3.5rem;
}
.cards {
  gap: 1.5rem;
  text-align: left;
}
article,
.panel,
footer {
  background: var(--ink);
  color: white;
  border-radius: 2rem;
  overflow: hidden;
}
article {
  position: relative;
  min-height: 26rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  isolation: isolate;
}
article img,
article:before {
  position: absolute;
  inset: 0;
  object-fit: cover;
  width: 100%;
  height: 100%;
  z-index: -2;
}
article:before {
  content: "";
  background: linear-gradient(#0007, transparent 40%, #000d);
  z-index: -1;
}
article i {
  background: #fff2;
  color: white;
  border: 1px solid #fff3;
  width: 2.75rem;
  height: 2.75rem;
}
h3 {
  font-size: 1.875rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}
article p {
  margin: 0.5rem 0 1.25rem;
  opacity: 0.85;
}
.tag {
  display: inline-flex;
  border-radius: 99rem;
  border: 1px solid #fff6;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
}
.service {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem 1.5rem;
  border-radius: 1.25rem;
}
.service h3 {
  flex: 1;
  font-size: 2.25rem;
}
.service span {
  width: 2.5rem;
  opacity: 0.4;
  font-size: 0.875rem;
}
.service p {
  width: 20rem;
}
.service i {
  width: 3rem;
  height: 3rem;
}
#rows > div + div {
  border-top: 1px solid var(--line);
}
.panel {
  padding: 4rem;
  margin-bottom: 7rem;
}
.panel h2 {
  max-width: 20ch;
  font-size: 2.25rem;
  margin-top: 1rem;
  font-weight: 500;
}
.numbers,
.cols {
  grid-template-columns: repeat(4, 1fr);
}
.numbers {
  margin-top: 3.5rem;
}
.numbers strong {
  font-size: 4.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.numbers p {
  margin-top: 0.75rem;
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
.success {
  text-align: center;
  padding-block: 2rem;
}
.success > svg {
  color: var(--orange);
  font-size: 3rem;
}
.success button {
  margin-top: 1rem;
}
a,
button,
i,
article,
.service,
.band b,
.pill svg {
  transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@media (hover: hover) and (pointer: fine) {
  .pill:hover,
  .brand:hover,
  .chip:hover,
  .band b:hover {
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
  article:hover {
    transform: translateY(-8px) scale(1.012);
  }
  article:hover i {
    transform: rotate(45deg) scale(1.08);
  }
  .service:hover {
    padding-inline: 2rem 1.25rem;
    background: var(--surface);
  }
  .service:hover i,
  .cols a:hover,
  .cols button:hover {
    translate: 4px;
    opacity: 1;
  }
  .social a:hover {
    scale: 1.1;
  }
  #menu.open nav > *:hover {
    color: white;
  }
  #menu nav > *:hover span {
    color: var(--orange);
  }
}
@media (max-width: 1023px) {
  header nav.row,
  .service p {
    display: none;
  }
  .hero {
    min-height: max(50rem, calc(100svh - 3.5rem));
  }
  .cols,
  .numbers {
    grid-template-columns: 1fr 1fr;
  }
  #about {
    grid-template-columns: 1fr;
  }
  .globe {
    min-height: 16rem;
  }
  .globe > svg {
    font-size: 16rem;
  }
  .cta {
    flex-direction: column;
    align-items: start;
    gap: 2rem;
  }
  #about,
  #services {
    padding-block: 5rem;
  }
}
@media (max-width: 767px) {
  .clock {
    display: none;
  }
  .cards {
    grid-template-columns: 1fr;
  }
  h1,
  footer h2 {
    font-size: 3rem;
  }
  .panel {
    padding: 3rem 1.5rem;
  }
  .numbers strong {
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
    height: min(45%, 95vw);
    object-position: 50% 0;
  }
  #home:after {
    background: linear-gradient(
      #0007,
      transparent 16%,
      transparent 22%,
      #16130f 44%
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
  .band,
  .legal {
    flex-direction: column;
  }
  .band {
    gap: 0.75rem;
  }
  .band b {
    height: 6rem;
    font-size: 1.875rem;
  }
  .cols {
    grid-template-columns: 1fr;
  }
  .numbers {
    gap: 2rem 1rem;
  }
  .globe {
    min-height: 14rem;
  }
  .globe > svg {
    font-size: 12rem;
  }
  #statement,
  h3,
  .service h3,
  .box h2 {
    font-size: 1.5rem;
  }
  .panel h2 {
    font-size: 1.875rem;
  }
  .service {
    padding: 1.5rem 0.5rem;
    gap: 1rem;
  }
  .service span {
    width: 1.75rem;
  }
  .service i {
    width: 2.5rem;
    height: 2.5rem;
  }
  article {
    padding: 1.5rem;
    min-height: 22rem;
  }
  .box {
    padding: 1.5rem;
    margin: auto auto 0;
  }
  .box .spread,
  .social {
    flex-wrap: wrap;
  }
  .panel {
    margin-bottom: 5rem;
  }
  #works {
    padding-bottom: 3rem;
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
