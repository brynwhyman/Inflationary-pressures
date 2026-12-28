{
  const { price, gramsPerWeek, hours, cpi, livingWage } = window.DATA;
  const $ = (id) => document.getElementById(id);
  const FIRST = 2000, LAST = 2026;
  const takings = price * gramsPerWeek;
  const dollars = (n) => "$" + Math.round(n).toLocaleString("en-NZ");

  // ---- The numbers ----
  const need = (y) => hours * (livingWage[y] ?? livingWage[2013] * cpi[y] / cpi[2013]);
  const cost = (y) => price * cpi[y] / cpi[FIRST];
  // Values between two years, so the pictures move smoothly.
  const between = (f, t) => {
    const a = Math.floor(t), b = Math.min(a + 1, LAST);
    return f(a) + (f(b) - f(a)) * (t - a);
  };

  // ---- Baggie ----
  // One bud: a bumpy cone of leaf with darker underside, highlights and orange hairs.
  const bud = (x, y, s, turn, tone) => `
    <g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">
      <path class="ol" fill="${tone}" d="M0-46C9-48 15-41 14-34C24-35 30-26 25-18C36-16 39-5 31 2C40 8 38 21 27 23C27 33 15 38 7 32C2 39-8 38-11 31C-21 36-32 29-29 20C-40 16-40 3-31-1C-38-9-33-20-23-20C-26-30-17-38-9-34C-11-41-7-46 0-46Z"/>
      <path fill="#2f7a35" opacity=".55" d="M31 2C40 8 38 21 27 23C27 33 15 38 7 32C2 39-8 38-11 31C-21 36-32 29-29 20C-18 27-6 22-2 16C8 24 22 18 31 2Z"/>
      <path class="ln" d="M-20-8C-14-15-5-13-3-6M4-20C10-25 17-21 17-14M4 5C10-2 20 0 22 8M-22 12C-16 6-7 8-5 15M-7-27C-3-31 3-29 4-25"/>
      <path class="hair" d="M-12-20q-5-4-3-9M12-6q7-1 8-7M-12 4q-7 1-9-4M9 17q5 5 11 2M0-10q-2-6 3-9"/>
      <path class="hi" d="M-24-8q1-6 7-7M-7-38q4-5 8-1"/>
    </g>`;
  const A = "#6cbf4b", B = "#57ad45", C = "#7fce58";
  const pile = [
    [104, 208, .95, -14, B], [160, 196, 1.05, 6, A], [216, 210, .95, 18, B],
    [82, 262, 1, -24, A], [135, 256, 1.1, 10, C], [190, 254, 1.1, -8, B], [240, 264, 1, 24, C],
    [104, 306, 1, 12, C], [160, 308, 1.08, -6, A], [217, 307, 1, 16, B],
  ];

  // One $1 coin seen from slightly above, sitting at height n in its stack.
  const FLOOR = 288, THICK = 11.5;
  const coin = (x, n, cls) => {
    const y = FLOOR - 10 - (n + 1) * THICK;
    return `<g class="${cls}">
      <path fill="#d99a1c" stroke="#1c1440" stroke-width="2.500" d="M${x - 37} ${y}v${THICK}a37 10 0 0 0 74 0v${-THICK}"/>
      <ellipse cx="${x}" cy="${y}" rx="37" ry="10" fill="#ffd34d" stroke="#1c1440" stroke-width="2.500"/>
      <ellipse cx="${x}" cy="${y}" rx="27" ry="6" fill="none" stroke="#d99a1c" stroke-width="2"/>
    </g>`;
  };
  const stack = (x, count, cls) => Array.from({ length: count }, (_, n) => coin(x, n, cls)).join("");
  const maxExtra = Math.round(cost(LAST)) - price;

  $("bag").innerHTML = `
    <style>
      .ol{stroke:#1c1440;stroke-width:4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
      .ln,.hair,.hi{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke}
      .ln{stroke:#1f5c2a;stroke-width:2.5}.hair{stroke:#f08a24;stroke-width:2.5}.hi{stroke:#d3f3a8;stroke-width:3}
      .extra{opacity:0;transform:translateY(-26px);transition:opacity .2s,transform .25s ease-in}
      .extra.on{opacity:1;transform:none}
      @media (prefers-reduced-motion:reduce){.extra{transition:none}}
    </style>
    <path d="M6 ${FLOOR}H394" stroke="#1c1440" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(-14 11) scale(.78)">
    <path fill="#a99be8" d="M48 36H290Q296 36 295 44L292 346Q291 366 272 366H66Q48 366 47 348Z"/>
    <path fill="#f4f1ff" d="M36 24H284Q288 24 288 30L284 334Q283 354 264 354H56Q37 354 36 334L32 30Q32 24 36 24Z"/>
    <g>${pile.map((b) => bud(...b)).join("")}</g>
    <path fill="#fff" opacity=".45" d="M50 96Q58 90 66 96L62 300Q56 314 52 300Z"/>
    <path fill="#fff" opacity=".3" d="M76 96Q82 92 86 96L82 220Q78 226 76 218Z"/>
    <path fill="#e2466b" d="M33 48H287L286.700 62H33.300Z"/>
    <path fill="none" stroke="#1c1440" stroke-width="3" d="M33 48H287M33 62H287"/>
    <path fill="none" stroke="#1c1440" stroke-width="5" stroke-linejoin="round" d="M36 24H284Q288 24 288 30L284 334Q283 354 264 354H56Q37 354 36 334L32 30Q32 24 36 24Z"/>
    <g transform="rotate(9 232 108)">
      <circle cx="235" cy="112" r="39" fill="#1c1440" opacity=".25"/>
      <circle cx="232" cy="108" r="39" fill="#ffd83d" stroke="#1c1440" stroke-width="4"/>
      <text x="232" y="120" text-anchor="middle" font-size="34" font-weight="800" fill="#1c1440" letter-spacing="-1">$20</text>
    </g>
    </g>
    ${stack(266, price, "")}${stack(351, maxExtra, "extra")}`;
  const extras = document.querySelectorAll(".extra");

  // ---- Family ----
  // A person in a 100 x 260 box, feet on the bottom edge.
  const body = "M30 66H70Q92 66 92 88V148Q92 156 84.500 156Q77 156 77 148V98H75V248Q75 259 64 259Q53 259 53 248V166H47V248Q47 259 36 259Q25 259 25 248V98H23V148Q23 156 15.500 156Q8 156 8 148V88Q8 66 30 66Z";
  const head = "M50 6A25 25 0 1 1 49.990 6Z";
  const longHair = "M50 4C70 4 78 18 78 34V58Q78 61 74 61H26Q22 61 22 58V34C22 18 30 4 50 4Z";
  const face = "M34 61V36Q50 34 58 22Q60 32 66 36V61";
  const people = [
    { x: 14, s: 1.06, top: head },
    { x: 118, s: .98, top: longHair },
    { x: 222, s: .68, top: head },
    { x: 300, s: .52, top: longHair },
  ];
  const BASE = 288;
  $("family").innerHTML = `
    <defs>${people.map((p, i) => `<clipPath id="c${i}"><path d="${p.top}"/><path d="${body}"/></clipPath>`).join("")}</defs>
    <path d="M6 ${BASE}H372" stroke="#1c1440" stroke-width="4" stroke-linecap="round"/>
    ${people.map((p, i) => `
      <g transform="translate(${p.x} ${BASE - 260 * p.s}) scale(${p.s})">
        <g fill="#fff"><path d="${p.top}"/><path d="${body}"/></g>
        <g clip-path="url(#c${i})"><rect class="fill" x="0" y="0" width="100" height="260" fill="#5a3fd6"/></g>
        <g fill="none" stroke="#1c1440" stroke-width="4"><path vector-effect="non-scaling-stroke" d="${p.top}"/><path vector-effect="non-scaling-stroke" d="${body}"/>${p.top === longHair ? `<path vector-effect="non-scaling-stroke" d="${face}"/>` : ""}</g>
      </g>`).join("")}`;
  const fills = document.querySelectorAll(".fill");

  // ---- Draw one moment in time ----
  const slider = $("slider");
  const draw = (t) => {
    const c = Math.round(between(cost, t)), n = between(need, t), cover = takings / n;
    const y = Math.round(t), gap = takings - n;

    extras.forEach((e, i) => e.classList.toggle("on", i < c - price));
    const level = 4 + 256 * (1 - Math.min(cover, 1)); // people span 4 to 260
    fills.forEach((f) => { f.setAttribute("y", level); f.setAttribute("height", 260 - level); });

    $("year").textContent = y;
    $("cost").textContent = dollars(c);
    $("cover").textContent = Math.round(cover * 100) + "%";
    $("need").textContent = dollars(n);
    document.body.classList.toggle("short", gap < 0);
    $("story").textContent = `Darren sells ${gramsPerWeek} grams for ${dollars(takings)} a week` + (gap >= 0
      ? `, which pays the bills with ${dollars(gap)} left over.`
      : ` and is ${dollars(-gap)} short. He’d have to sell ${Math.ceil(n / price)} grams to pay the bills.`);
    slider.setAttribute("aria-valuetext", `${y}: dealing pays for ${Math.round(cover * 100)}% of living costs`);
  };

  // Mark the first year his takings fall short, lined up with the 34px thumb.
  let crossYear = FIRST;
  while (crossYear < LAST && need(crossYear) <= takings) crossYear++;
  const at = (crossYear - FIRST) / (LAST - FIRST);
  $("cross").textContent = `${crossYear}: first year short`;
  $("cross").style.left = `calc(17px + (100% - 34px) * ${at})`;

  // ---- Movement ----
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let now = LAST, frame = 0;
  const stop = () => { cancelAnimationFrame(frame); $("play").textContent = "Play"; };

  const glide = (to, ms, ease, moveThumb) => {
    cancelAnimationFrame(frame);
    if (still.matches) ms = 0;
    const from = now, start = performance.now();
    const step = (time) => {
      const p = ms ? Math.min(Math.max((time - start) / ms, 0), 1) : 1;
      now = p === 1 ? to : from + (to - from) * ease(p);
      if (moveThumb) slider.value = Math.round(now);
      draw(now);
      if (p < 1) frame = requestAnimationFrame(step); else stop();
    };
    step(start);
  };

  const play = () => {
    now = FIRST;
    slider.value = FIRST;
    $("play").textContent = "Stop";
    // Hold on 2000 for a moment before setting off.
    glide(LAST, 9000, (p) => Math.max(0, (p - .12) / .88), true);
  };

  slider.addEventListener("input", () => {
    stop();
    glide(+slider.value, 220, (p) => 1 - (1 - p) ** 2, false);
  });
  $("play").addEventListener("click", () => {
    if ($("play").textContent === "Stop") {
      stop();
      now = +slider.value;
      draw(now);
    } else play();
  });

  if (still.matches) draw(LAST); else play();
}
