/*
 * prepare-clothes.mjs
 * -------------------
 * Draws every hat and robe the frog can wear:
 *
 *   public/frog/hat-<key>.webp    one picture per hat
 *   public/frog/robe-<key>.webp   one picture per robe
 *   public/frog/frog-classic.png  the frog in its first outfit, ready made
 *
 * Each picture is as big as frog.png and see-through everywhere else, so the
 * game only has to lay a hat and a robe over the frog (app/lib/frog-paint.ts).
 *
 * Run it again after changing a design here:
 *
 *   node scripts/prepare-clothes.mjs            (all of them)
 *   node scripts/prepare-clothes.mjs royal moss (only these)
 *
 * The outlines were traced from the mascot drawing. All positions are pixels
 * of public/frog/frog.png. The keys match CLOTH_DESIGNS in app/lib/catalog.ts.
 */
import sharp from "sharp";

const W = 579;
const H = 706;
const OUT = "public/frog";
const SHARP = 3; // drawn this many times bigger, then shrunk: cleaner edges
const INK = "#050308";

/* ---- Curves ----------------------------------------------------------------- */
const f = (n) => Math.round(n * 100) / 100;

/* A smooth curve through a list of points, as many short steps. */
function smooth(points, steps = 10) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push(
        [0, 1].map(
          (c) =>
            0.5 *
            (2 * p1[c] +
              (p2[c] - p0[c]) * t +
              (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t +
              (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t),
        ),
      );
    }
  }
  out.push(points.at(-1));
  return out;
}
const line = (points) =>
  "M" + points.map((p) => `${f(p[0])} ${f(p[1])}`).join("L");
const shape = (...lists) => line(lists.flat()) + "Z";
const back = (points) => [...points].reverse();

/* A line as thick as the numbers say along its way, like a brush stroke. */
function brush(points, widths, color = INK) {
  const n = points.length;
  const left = [];
  const right = [];
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const at = (i / (n - 1)) * (widths.length - 1);
    const k = Math.min(widths.length - 2, Math.floor(at));
    const w = (widths[k] + (widths[k + 1] - widths[k]) * (at - k)) / 2;
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    left.push([p[0] + nx * w, p[1] + ny * w]);
    right.push([p[0] - nx * w, p[1] - ny * w]);
  });
  return `<path d="${shape(left, back(right))}" fill="${color}" stroke="${color}" stroke-width=".6" stroke-linejoin="round"/>`;
}

/* ---- Cloth that bends --------------------------------------------------------
   A patch is a piece of cloth between two edges. Patterns are placed on it by
   `u` (0 = one edge, 1 = the other) and `v` (pixels along its length), so
   they follow the bend of the hat and get narrower towards the sides.        */
function patch(edgeA, edgeB, bow) {
  const even = (points) => {
    const far = [0];
    for (let i = 1; i < points.length; i++)
      far.push(
        far[i - 1] +
          Math.hypot(
            points[i][0] - points[i - 1][0],
            points[i][1] - points[i - 1][1],
          ),
      );
    return (t) => {
      const want = t * far.at(-1);
      let i = 1;
      while (i < far.length - 1 && far[i] < want) i++;
      const k = (want - far[i - 1]) / (far[i] - far[i - 1] || 1);
      return [0, 1].map(
        (c) => points[i - 1][c] + (points[i][c] - points[i - 1][c]) * k,
      );
    };
  };
  // Each edge comes in matching sections, so both bend at the same place.
  const a = edgeA.map(even);
  const b = edgeB.map(even);
  const lengths = a.map((edge, i) => {
    let sum = 0;
    let last = null;
    for (let t = 0; t <= 20; t++) {
      const p = edge(t / 20);
      const q = b[i](t / 20);
      const middle = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      if (last) sum += Math.hypot(middle[0] - last[0], middle[1] - last[1]);
      last = middle;
    }
    return sum;
  });
  const length = lengths.reduce((x, y) => x + y, 0);

  const edges = (v) => {
    let i = 0;
    let rest = v;
    while (i < lengths.length - 1 && rest > lengths[i]) rest -= lengths[i++];
    const t = Math.max(0, Math.min(1, rest / lengths[i]));
    return [a[i](t), b[i](t)];
  };
  const at = (u, v) => {
    const [p, q] = edges(v);
    const inside = Math.max(0, Math.min(1, u));
    const k = (1 - Math.cos(Math.PI * inside)) / 2 + (u - inside);
    const lift = bow * 4 * inside * (1 - inside);
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    return [p[0] + dx * k + dy * lift, p[1] + dy * k - dx * lift];
  };
  const width = (v) => {
    const [p, q] = edges(v);
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  };
  return { at, width, length };
}

/* Puts a small drawing on the cloth: turned and squeezed to fit that spot. */
function place(cloth, u, v, size, turn, art) {
  const [x, y] = cloth.at(u, v);
  const a = cloth.at(u - 0.03, v);
  const b = cloth.at(u + 0.03, v);
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const squeeze =
    0.62 + 0.38 * Math.sin(Math.PI * Math.max(0.06, Math.min(0.94, u)));
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((angle * 180) / Math.PI)}) scale(${f(size * squeeze)} ${f(size)}) rotate(${turn})">${art}</g>`;
}

/* A band across the cloth. top/bottom: where its edges are at each u. */
function ribbon(cloth, bottom, top, color, extra = "") {
  const steps = 48;
  const us = Array.from(
    { length: steps + 1 },
    (_, i) => -0.06 + (1.12 * i) / steps,
  );
  return `<path d="${shape(
    us.map((u) => cloth.at(u, bottom(u))),
    back(us).map((u) => cloth.at(u, top(u))),
  )}" fill="${color}" ${extra}/>`;
}
/* A thin line across (v = along(u)) or along (u stays) the cloth. */
function across(cloth, along, color, width, extra = "") {
  const us = Array.from({ length: 49 }, (_, i) => -0.05 + (1.1 * i) / 48);
  return `<path d="${line(us.map((u) => cloth.at(u, along(u))))}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
}
function lengthwise(cloth, u, color, width, extra = "") {
  const vs = Array.from({ length: 61 }, (_, i) => (cloth.length * i) / 60);
  return `<path d="${line(vs.map((v) => cloth.at(u, v)))}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
}

/* ---- Little drawings (all about 2 wide, centered on 0,0) ------------------- */
const starPoints = (inner, points = 5) =>
  shape(
    Array.from({ length: points * 2 }, (_, i) => {
      const r = i % 2 ? inner : 1;
      const a = (Math.PI * i) / points - Math.PI / 2;
      return [r * Math.cos(a), r * Math.sin(a)];
    }),
  );
/* A five-pointed star: darker rim, the color, and a lit middle. */
const star = (color, rim, shine) =>
  `<path d="${starPoints(0.46)}" fill="${color}" stroke="${rim}" stroke-width=".13" stroke-linejoin="round"/>
   <path d="${starPoints(0.46)}" transform="translate(-.03 -.04) scale(.56)" fill="${shine}" stroke="${shine}" stroke-width=".16" stroke-linejoin="round"/>`;
const twinkle = (color) =>
  `<path d="${starPoints(0.24, 4)}" fill="${color}" stroke="${color}" stroke-width=".12" stroke-linejoin="round"/>`;
const bead = (color) => `<circle r="1" fill="${color}"/>`;
const moon = (color, rim, shine) =>
  `<path d="M.35 -.95A1 1 0 1 0 .95 .4A.82 .82 0 1 1 .35 -.95Z" fill="${color}" stroke="${rim}" stroke-width=".12" stroke-linejoin="round"/>
   <path d="M-.35 -.62A.8 .8 0 0 0 -.42 .55" fill="none" stroke="${shine}" stroke-width=".16" stroke-linecap="round"/>`;
const snowflake = (color) =>
  [0, 60, 120, 180, 240, 300]
    .map(
      (turn) =>
        `<path transform="rotate(${turn})" d="M0 0V-1M0 -.55L-.28 -.8M0 -.55L.28 -.8M0 -.3L-.2 -.45M0 -.3L.2 -.45" fill="none" stroke="${color}" stroke-width=".14" stroke-linecap="round"/>`,
    )
    .join("") + `<circle r=".14" fill="${color}"/>`;
const dot = (color, rim, shine) =>
  `<circle r="1" fill="${color}" stroke="${rim}" stroke-width=".12"/><path d="M-.62 -.12A.64 .64 0 0 1 -.1 -.63" fill="none" stroke="${shine}" stroke-width=".22" stroke-linecap="round"/>`;
const clover = (color, rim) =>
  [0, 120, 240]
    .map(
      (turn) =>
        `<path transform="rotate(${turn})" d="M0 -.05C-.75 -.25 -.75 -1.05 -.3 -1.02C-.1 -1 0 -.85 0 -.8C0 -.85 .1 -1 .3 -1.02C.75 -1.05 .75 -.25 0 -.05Z" fill="${color}" stroke="${rim}" stroke-width=".1" stroke-linejoin="round"/>`,
    )
    .join("");
const diamond = (color, rim, shine) =>
  `<path d="M0 -1L.68 0L0 1L-.68 0Z" fill="${color}" stroke="${rim}" stroke-width=".14" stroke-linejoin="round"/><path d="M0 -.62L-.4 0L0 0Z" fill="${shine}"/>`;
const flame = (color, rim, inner) =>
  `<path d="M0 -1.15C.1 -.6 .72 -.35 .72 .3C.72 .8 .4 1 0 1S-.72 .8 -.72 .3C-.72 0 -.5 -.15 -.42 -.45C-.2 -.35 -.1 -.6 0 -1.15Z" fill="${color}" stroke="${rim}" stroke-width=".12" stroke-linejoin="round"/><path d="M.02 -.3C.1 0 .38 .12 .38 .45C.38 .72 .2 .84 0 .84S-.38 .72 -.38 .45C-.38 .2 -.1 .1 .02 -.3Z" fill="${inner}"/>`;

/* ---- The outlines of the hat ------------------------------------------------ */
const CONE_LEFT = smooth([
  [169, 240],
  [170.5, 232],
  [175, 220],
  [186, 207],
  [199, 198.5],
  [216, 190],
  [242, 181],
  [270, 166],
  [282, 154],
  [291, 136],
  [296, 106],
  [301, 74],
  [309, 48],
  [322, 28],
  [340, 14],
  [364, 8.5],
]);
const TIP_TOP = smooth([
  [364, 8.5],
  [384, 11],
  [406, 20],
  [428, 34],
  [450, 54],
  [470, 78],
  [487, 104],
  [500, 134],
  [512, 170],
  [519, 200],
  [523, 232],
]);
const CONE_RIGHT = smooth([
  [378, 324],
  [384, 312],
  [389.5, 299],
  [395, 275],
  [399, 252],
  [401.8, 230],
  [403, 200],
  [403, 178],
  [401.5, 150],
  [399.5, 127],
  [397, 104],
  [394.5, 82],
  [393.5, 61],
]);
const TIP_FOLD = smooth([
  [393.5, 61],
  [394.5, 82],
  [397, 104],
]);
const TIP_LOW = smooth([
  [397, 104],
  [410, 109],
  [442, 128],
  [470, 148],
  [492, 170],
  [510, 194],
  [519, 212],
  [523, 232],
]);
const CROWN = smooth([
  [56, 216],
  [63, 213],
  [77, 212],
  [100, 215],
  [125, 221],
  [150, 232],
  [168, 241],
  [190, 252],
  [210, 260],
  [230, 266],
  [250, 269.5],
  [270, 272],
  [287, 275],
  [303, 279],
  [320, 285],
  [337, 292.5],
  [352, 301],
  [365, 312],
  [377, 324],
  [387, 336],
  [402, 348],
  [420, 364],
  [438, 377.5],
  [453, 388],
  [463, 397],
  [471, 408],
]);
const CROWN_BASE = CROWN.filter((p) => p[0] >= 168 && p[0] <= 378);
const BRIM_LEFT = smooth([
  [56, 216],
  [76, 239],
  [90, 259],
  [104, 282],
  [116, 302],
  [128.5, 326],
]);
const BRIM_EYE = smooth([
  [128.5, 326],
  [131, 314],
  [134.5, 304],
  [139.5, 296.5],
]);
const BRIM_CURL = [
  ...smooth([
    [139.5, 296.5],
    [139.5, 285],
    [137, 272],
    [131, 258.5],
  ]),
  ...smooth([
    [131, 258.5],
    [140, 266.5],
    [152, 274],
    [166, 279],
    [176, 279.5],
  ]),
];
const BRIM_FRONT = [
  ...smooth([
    [176, 279.5],
    [190, 283.5],
    [205, 287],
    [220, 289.5],
    [237, 291],
  ]),
  ...smooth([
    [237, 291],
    [250, 285.5],
    [262, 283],
    [276, 283.5],
    [288, 287.5],
    [297, 293],
    [305, 300],
    [312, 310],
    [319, 322],
  ]),
];
const BRIM_UNDER = smooth([
  [319, 322],
  [337, 338],
  [353, 355],
  [370, 371],
  [387, 385],
  [401, 393],
]);
const BRIM_NOTCH = smooth([
  [401, 393],
  [389, 397.5],
  [377, 404],
  [379, 415],
]);
const BRIM_LOW = smooth([
  [379, 415],
  [402, 417.5],
  [420, 415],
  [437, 411],
  [453, 407],
  [471, 408],
]);
const BRIM_RIM = [
  ...BRIM_LEFT,
  ...BRIM_EYE,
  ...BRIM_CURL,
  ...BRIM_FRONT,
  ...BRIM_UNDER,
  ...BRIM_NOTCH,
  ...BRIM_LOW,
];
const CONE = shape(
  CONE_LEFT,
  TIP_TOP,
  back(TIP_LOW),
  back(CONE_RIGHT).slice(8),
  back(CROWN_BASE),
);
const TIP = shape(
  smooth([
    [393.5, 61],
    [394.5, 82],
    [397, 104],
  ]),
  TIP_LOW,
  back(TIP_TOP).filter((p) => p[0] > 396),
);
const BRIM = shape(
  CROWN,
  back(BRIM_LOW),
  back(BRIM_NOTCH),
  back(BRIM_UNDER),
  back(BRIM_FRONT),
  back(BRIM_CURL),
  back(BRIM_EYE),
  back(BRIM_LEFT),
);

const HAT_CLOTH = patch(
  [CONE_LEFT, TIP_TOP],
  [CONE_RIGHT, [...TIP_FOLD, ...TIP_LOW.slice(1)]],
  0.055,
);
/* The hat band: a strip that sits right above the brim. */
const BAND_TOP = CROWN_BASE.map(([x, y], i) => {
  const t = i / (CROWN_BASE.length - 1);
  return [x + 2 + 10 * t, y - 21 - 4 * Math.sin(Math.PI * t)];
});
const BAND = shape(CROWN_BASE, back(BAND_TOP));
const BUCKLE = [281, 260]; // the middle of the band, turned with it

/* ---- The outlines of the robe ----------------------------------------------- */
const SLEEVE_OUT = smooth([
  [173, 444],
  [166, 468],
  [158.5, 495],
  [153.5, 523],
  [151, 547],
  [147.5, 570],
  [146, 587],
  [146.5, 601],
]);
const SLEEVE_IN = smooth([
  [180, 452],
  [190, 462],
  [202, 478],
]);
const SLEEVE_UNDER = smooth([
  [202, 478],
  [200, 492],
  [197, 512],
  [194, 527],
  [191, 547],
  [188, 570],
  [186, 587],
  [184.5, 607],
]);
const SLEEVE_END = smooth([
  [146.5, 601],
  [160, 598],
  [172, 600.5],
  [184.5, 607],
]);
const SLEEVE = shape(
  SLEEVE_OUT,
  SLEEVE_END,
  back(SLEEVE_UNDER),
  back(SLEEVE_IN),
);
const CUFF_L = shape(
  SLEEVE_END,
  [
    [185.5, 621],
    [177, 623.5],
    [173, 611],
  ],
  smooth([
    [173, 611],
    [168, 609],
    [157, 607],
    [147.5, 610],
  ]),
);
const CUFF_L_EDGE = smooth([
  [147.5, 610],
  [157, 607],
  [168, 609],
  [178, 615],
  [185.5, 621],
]);

const COLLAR_L_LOW = smooth([
  [180, 452],
  [186, 449],
  [197, 447.5],
  [210, 450],
  [223, 456],
  [236, 467],
]);
const COLLAR_L = shape(
  [
    [171, 437.5],
    [185, 442],
    [202, 443],
    [222, 444],
  ],
  smooth([
    [222, 444],
    [230, 453],
    [237, 465],
  ]),
  back(COLLAR_L_LOW),
);
const COLLAR_R_LOW = smooth([
  [243, 467.5],
  [250, 462.5],
  [265, 454],
  [285, 447.5],
  [302, 444.5],
  [318, 444],
  [338, 445.5],
]);
const COLLAR_R = shape(
  COLLAR_R_LOW,
  [
    [339, 434],
    [343, 426],
    [332, 422],
  ],
  smooth([
    [332, 422],
    [315, 432],
    [293, 438],
    [268, 442.5],
    [250, 445],
  ]),
  smooth([
    [250, 445],
    [245, 452.5],
    [240, 464],
  ]),
);
const LINING = shape([
  [220, 443],
  [252, 444],
  [245, 452.5],
  [239, 466],
  [230, 453],
]);

const HEM = smooth([
  [201, 594],
  [213, 592.5],
  [228, 594],
  [243, 598],
  [260, 605],
  [277, 613],
  [293, 622.5],
  [310, 630],
  [327, 634],
  [347, 634.5],
  [368, 630],
  [385, 622],
  [398, 608],
  [408, 588],
  [411.5, 570],
]);
const CHEST_LEFT_TOP = smooth([
  [180, 452],
  [190, 462],
  [202, 478],
  [211, 498],
  [213, 503],
]);
const CHEST_LEFT_LOW = smooth([
  [200, 535],
  [198, 553],
  [198, 570],
  [199, 587],
  [201, 594],
]);
const CHEST = shape(
  CHEST_LEFT_TOP,
  [
    [213, 520],
    [200, 535],
  ],
  CHEST_LEFT_LOW,
  HEM,
  [
    [400, 520],
    [345, 425],
  ],
  back(COLLAR_R_LOW),
  back(COLLAR_L_LOW),
);
const BACK_TOP = smooth([
  [382, 433],
  [390, 445],
  [403, 463],
  [418, 482],
]);
const BACK_EDGE = smooth([
  [418, 482],
  [415, 493],
  [411, 513],
  [409, 537],
  [411, 558],
  [411.5, 570],
]);
const BACK = shape(
  [
    [369, 419],
    [377, 417],
  ],
  BACK_TOP,
  BACK_EDGE,
  [
    [408, 588],
    [390, 610],
    [360, 560],
  ],
);

const ARM_IN = smooth([
  [343, 428],
  [339, 438],
  [339, 462],
  [345, 487],
  [353, 510],
  [362, 530],
  [367, 543],
]);
const ELBOW = smooth([
  [367, 543],
  [363, 552],
  [353, 563],
  [340, 570],
  [331, 570.5],
]);
const ARM_OUT = smooth([
  [343, 428],
  [350, 422.5],
  [363, 421],
  [373, 425],
  [379, 432.5],
  [385, 453],
  [392, 487],
  [398, 520],
  [402.5, 550],
  [402.5, 570],
  [398, 588],
]);
const ARM_LOW = smooth([
  [398, 588],
  [385, 605],
  [368, 614],
  [347, 618],
  [322, 616.5],
]);
const ARM = shape(
  ARM_OUT,
  ARM_LOW,
  [
    [331.5, 587],
    [331, 570.5],
  ],
  back(ELBOW),
  back(ARM_IN),
);
const ARM_FOLD = smooth([
  [367, 543],
  [370, 530],
  [370, 519],
  [367, 512.5],
]);
const CUFF_R_OUT = smooth([
  [323, 568],
  [331, 570],
  [332, 587],
  [329.5, 602],
  [323, 615.5],
  [317, 616],
  [310, 610],
  [304.5, 598],
  [305, 585],
]);
const CUFF_R = shape(CUFF_R_OUT, [
  [312, 588],
  [322, 592],
]);
const CUFF_R_HOLE = shape(
  smooth([
    [311.5, 586],
    [318, 590.5],
    [322.5, 591],
    [321.5, 600],
    [316.5, 610],
    [312.5, 600],
    [311.5, 586],
  ]),
);

/* The hands rest on the robe, so they are cut out of it. */
const HAND_TOP = smooth([
  [208, 516],
  [210, 507],
  [215, 499],
  [225, 492],
  [238, 490],
  [252, 493],
  [260, 501],
  [270, 501.5],
  [282, 506],
  [292, 517],
  [298, 533],
  [305, 548],
  [313, 560],
  [323, 568],
]);
const HAND_LOW = smooth([
  [322, 591],
  [308, 586],
  [300, 577],
  [288, 562],
  [277, 551],
  [267, 548],
  [256, 556],
]);
const FINGER = smooth([
  [242, 569],
  [236, 555],
  [233, 537],
  [237, 520],
  [245, 508],
]);
const HANDS = [
  `<path d="${shape(HAND_TOP, HAND_LOW, [[254, 562]], FINGER, [
    [237, 517.5],
    [226, 517.5],
    [214, 516],
  ])}"/>`,
  `<ellipse cx="214" cy="526" rx="12.8" ry="11.6"/>`,
  `<ellipse cx="235.5" cy="568.5" rx="13" ry="14.5"/>`,
  `<circle cx="254" cy="575" r="13.2"/>`,
];

const SLEEVE_CLOTH = patch(
  [
    smooth([
      [176, 430],
      ...[
        [166, 468],
        [158.5, 495],
        [153.5, 523],
        [147.5, 570],
        [146, 612],
      ],
    ]),
  ],
  [
    smooth([
      [206, 440],
      [204, 478],
      [197, 512],
      [191, 547],
      [186, 587],
      [184, 625],
    ]),
  ],
  -0.05,
);
const CHEST_CLOTH = patch(
  [
    smooth([
      [186, 425],
      [194, 470],
      [196, 520],
      [196, 570],
      [202, 640],
    ]),
  ],
  [
    smooth([
      [420, 425],
      [418, 480],
      [413, 530],
      [414, 580],
      [410, 640],
    ]),
  ],
  -0.05,
);
const ARM_CLOTH = patch(
  [ARM_IN, [...ELBOW, [318, 571]]],
  [
    smooth([
      [374, 424],
      [385, 453],
      [392, 487],
      [398, 520],
      [402.5, 550],
    ]),
    [
      ...smooth([
        [402.5, 550],
        [402.5, 570],
        [398, 588],
      ]),
      ...ARM_LOW,
    ],
  ],
  -0.05,
);

/* ---- Light and shade --------------------------------------------------------
   The same light for every design: it comes from the top left, like on the
   rest of the frog.                                                          */
const soft = (blur) => `filter="url(#b${blur})"`;
const FILTERS = [1, 2, 3, 5, 9]
  .map(
    (n) =>
      `<filter id="b${n}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${n}"/></filter>`,
  )
  .join("");
const shadow = (d, dark, opacity, blur) =>
  `<path d="${d}" fill="${dark}" opacity="${opacity}" ${soft(blur)} style="mix-blend-mode:multiply"/>`;
const light = (points, width, opacity, blur, color = "#fff") =>
  `<path d="${line(points)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}" ${soft(blur)}/>`;
/* A crease in the cloth: a soft dark line that starts at an edge (the first
   point) and fades out. */
const crease = (points, dark, width = 5) =>
  `<g opacity=".55" style="mix-blend-mode:multiply" ${soft(2)}>${brush(smooth(points), [width, width * 0.7, 0], dark)}</g>`;

function hatShade(dark) {
  return [
    // Round body: darker to the right, with the big shadow low on the right
    shadow(
      shape(
        back(CONE_RIGHT),
        [
          [378, 330],
          [330, 330],
        ],
        smooth([
          [330, 296],
          [352, 272],
          [368, 235],
          [376, 190],
          [374, 130],
          [376, 80],
          [388, 55],
        ]),
      ),
      dark,
      0.4,
      9,
    ),
    shadow(
      shape(
        smooth([
          [404, 192],
          [396, 222],
          [384, 246],
          [368, 266],
          [350, 281],
          [334, 292],
        ]),
        [
          [340, 330],
          [400, 340],
          [420, 200],
        ],
      ),
      dark,
      0.78,
      2,
    ),
    // The folded tip hangs in the shade
    shadow(
      shape(
        smooth([
          [390, 58],
          [412, 61],
          [440, 72],
          [466, 90],
          [486, 118],
          [498, 150],
        ]),
        [
          [530, 240],
          [500, 240],
          [390, 110],
        ],
      ),
      dark,
      0.78,
      3,
    ),
    // Lit rim on the left and over the top
    light(CONE_LEFT.slice(0, 70), 20, 0.62, 5),
    light(
      CONE_LEFT.slice(70).map(([x, y]) => [x + 5, y + 4]),
      17,
      0.6,
      5,
    ),
    light(
      smooth([
        [384, 20],
        [408, 30],
        [430, 46],
        [448, 64],
      ]),
      9,
      0.4,
      3,
    ),
    light(
      smooth([
        [318, 245],
        [330, 214],
        [338, 178],
      ]),
      16,
      0.22,
      9,
    ),
    crease(
      [
        [396, 74],
        [372, 86],
        [346, 86],
      ],
      dark,
      8,
    ),
    crease(
      [
        [398, 98],
        [378, 112],
        [354, 118],
      ],
      dark,
      7,
    ),
    crease(
      [
        [280, 158],
        [304, 170],
        [330, 170],
      ],
      dark,
      8,
    ),
  ].join("");
}
function brimShade(dark) {
  return [
    shadow(
      shape(
        smooth([
          [262, 272],
          [290, 292],
          [306, 301],
          [330, 298],
          [348, 297],
        ]),
        [
          [480, 380],
          [480, 425],
          [370, 425],
          [318, 324],
        ],
      ),
      dark,
      0.78,
      2,
    ),
    shadow(
      shape(
        CROWN_BASE,
        back(CROWN_BASE).map(([x, y]) => [x, y + 8]),
      ),
      dark,
      0.45,
      2,
    ),
    shadow(
      shape(BRIM_CURL, [
        [176, 272],
        [150, 262],
        [128, 246],
        [126, 280],
      ]),
      dark,
      0.4,
      3,
    ),
    light(
      smooth([
        [66, 217],
        [84, 217],
        [110, 221],
        [138, 231],
        [158, 241],
      ]),
      9,
      0.7,
      3,
    ),
    light(
      smooth([
        [70, 226],
        [88, 250],
        [104, 276],
        [117, 300],
      ]),
      8,
      0.62,
      3,
    ),
    light(
      smooth([
        [392, 348],
        [420, 370],
        [446, 389],
      ]),
      4,
      0.16,
      2,
    ),
  ].join("");
}

/* ---- The designs --------------------------------------------------------------
   base/deep    the cloth, lit and in the lower part
   dark         what the shadows are tinted with
   trim         the edging: [color, darker line, stitches]
   band         the hat band: [color, darker line, (unused: no stitches on it)]
   pattern      draws on a patch; `big` is 1 for the hat, smaller for the robe */
const stripesOf = (cloth, step, slant, draw) => {
  let out = "";
  for (let v = -300; v < cloth.length + 300; v += step)
    out += draw((u) => v + slant * u, v);
  return out;
};
const spots = (cloth, gap, rows, draw) => {
  let out = "";
  let row = 0;
  for (let v = gap * 0.5; v < cloth.length; v += gap * 0.82, row++) {
    const n = Math.max(2, Math.round((cloth.width(v) * 1.25) / gap));
    for (let i = -1; i <= n; i++) {
      const u = (i + (row % 2 ? 0.5 : 0)) / n;
      if (u > -0.06 && u < 1.06) out += draw(u, v, row + i);
    }
  }
  return out;
};

/* Where the big and small stars go: [u, v, size, turn]. */
const STAR_SPOTS = {
  hat: {
    big: [
      [0.2, 58, 34, -14],
      [0.6, 118, 42, 10],
      [0.3, 236, 29, -12],
      [0.42, 362, 23, 20],
      [0.45, 446, 14, 10],
    ],
    small: [
      [0.5, 60, 7],
      [0.78, 52, 6],
      [0.36, 130, 6.5],
      [0.22, 170, 5],
      [0.6, 188, 5.5],
      [0.8, 206, 4.5],
      [0.6, 262, 5],
      [0.25, 306, 4.5],
      [0.5, 410, 3.6],
    ],
  },
  chest: {
    big: [
      [0.53, 56, 30, 8],
      [0.12, 146, 22, -12],
      [0.34, 152, 17, 16],
      [0.6, 134, 19, -8],
      [0.2, 46, 12, 14],
      [0.9, 90, 20, 12],
    ],
    small: [
      [0.3, 72, 4.5],
      [0.42, 108, 4.5],
      [0.66, 94, 4],
      [0.27, 178, 4],
      [0.5, 186, 4.5],
      [0.8, 196, 4],
    ],
  },
  sleeve: {
    big: [
      [0.42, 62, 17, -10],
      [0.6, 122, 14, 14],
      [0.35, 164, 12, -8],
    ],
    small: [
      [0.75, 88, 3.2],
      [0.25, 100, 3.2],
      [0.7, 160, 3],
    ],
  },
  arm: {
    big: [
      [0.5, 44, 16, 12],
      [0.46, 112, 17, -12],
      [0.55, 182, 15, 40],
    ],
    small: [
      [0.7, 78, 3.4],
      [0.3, 80, 3.4],
      [0.7, 146, 3.4],
      [0.35, 150, 3.4],
    ],
  },
};
const sky = (spotsFor, cloth, big, small) =>
  spotsFor.small
    .map(([u, v, s]) => place(cloth, u, v, s, 0, small(s)))
    .join("") +
  spotsFor.big
    .map(([u, v, s, turn], i) => place(cloth, u, v, s, turn, big(i)))
    .join("");

const DESIGNS = {
  classic: {
    base: "#bb4be6",
    deep: "#8f14cf",
    dark: "#2c0548",
    trim: ["#ffd92e", "#b97e00", "#fff6b0"],
    band: ["#5a149a", "#2c0650", "#ffd92e"],
    gem: "buckle",
    pattern: (cloth, spot) =>
      sky(
        STAR_SPOTS[spot],
        cloth,
        () => star("#ffe31f", "#d79a00", "#fff58f"),
        () => twinkle("#f3cbff"),
      ),
  },
  midnight: {
    base: "#3a4bb8",
    deep: "#1c2470",
    dark: "#070a2e",
    trim: ["#dfe6ff", "#7482c4", "#4d5cb0"],
    band: ["#11163f", "#05071d", "#dfe6ff"],
    gem: "moon",
    pattern: (cloth, spot) => {
      const s = STAR_SPOTS[spot];
      // Thin lines join the small stars into constellations.
      const joined = line(s.small.map(([u, v]) => cloth.at(u, v)));
      return (
        `<path d="${joined}" fill="none" stroke="#a9b8ff" stroke-width="1.1" stroke-dasharray="1 4" stroke-linecap="round" opacity=".75"/>` +
        sky(
          s,
          cloth,
          (i) =>
            i % 3 === 1
              ? moon("#fff3c4", "#c9a94e", "#fff")
              : star("#f5f7ff", "#93a2e0", "#fff"),
          () => twinkle("#dbe3ff"),
        )
      );
    },
  },
  frost: {
    base: "#7cd9f8",
    deep: "#2c9fd9",
    dark: "#0b3565",
    trim: ["#f6fdff", "#8cc6e4", "#a9dcf2"],
    band: ["#1f6fb2", "#0c3c6b", "#dff6ff"],
    gem: "snow",
    pattern: (cloth, spot) =>
      sky(
        STAR_SPOTS[spot],
        cloth,
        (i) =>
          i % 2 ? star("#ffffff", "#7cc3e6", "#e6f8ff") : snowflake("#ffffff"),
        (s) =>
          s > 5
            ? snowflake("#f1fbff")
            : bead("#e6f8ff").replace('r="1"', 'r=".45"'),
      ),
  },
  bubblegum: {
    base: "#ff8ccb",
    deep: "#ee4a9f",
    dark: "#6a0c47",
    trim: ["#fff3fa", "#e07ab2", "#f58fc6"],
    band: ["#c81f7b", "#74093f", "#ffd3ea"],
    gem: "bow",
    pattern: (cloth, spot, big) =>
      spots(cloth, 34 * big, 0, (u, v, i) =>
        place(
          cloth,
          u,
          v,
          (i % 3 === 0 ? 10.5 : 8) * big,
          0,
          dot(
            i % 3 === 0 ? "#fff" : "#ffe0f1",
            "#e878b6",
            i % 3 === 0 ? "#ffd3ea" : "#fff",
          ),
        ),
      ),
  },
  candy: {
    base: "#fff6f3",
    deep: "#ffdcd8",
    dark: "#5c0a1c",
    trim: ["#e5303c", "#8e0c1c", "#ffc9c9"],
    band: ["#1f9d57", "#0a5229", "#c9ffdc"],
    gem: "candy",
    pattern: (cloth, _spot, big) =>
      stripesOf(
        cloth,
        46 * big,
        120 * big,
        (at) =>
          ribbon(cloth, at, (u) => at(u) + 22 * big, "#e5303c") +
          ribbon(
            cloth,
            (u) => at(u) + 3 * big,
            (u) => at(u) + 7 * big,
            "#ff7a7a",
          ) +
          across(cloth, (u) => at(u) + 29 * big, "#ee5a60", 1.8 * big) +
          across(cloth, (u) => at(u) + 39 * big, "#ee5a60", 1.8 * big),
      ),
  },
  moss: {
    base: "#5cbc5f",
    deep: "#2f8a43",
    dark: "#08301b",
    trim: ["#e2c27a", "#83602a", "#fff0c2"],
    band: ["#6b4522", "#341e0b", "#e9cd8c"],
    gem: "clover",
    pattern: (cloth, _spot, big) => {
      // A tartan: wide see-through bands both ways, with thin lines between.
      let out = stripesOf(
        cloth,
        44 * big,
        0,
        (at) =>
          ribbon(
            cloth,
            at,
            (u) => at(u) + 20 * big,
            "#145c30",
            'opacity=".5"',
          ) +
          across(
            cloth,
            (u) => at(u) + 32 * big,
            "#f3e58b",
            1.5 * big,
            'opacity=".85"',
          ),
      );
      const n = big === 1 ? 5 : 4;
      for (let i = 0; i < n; i++) {
        out += lengthwise(
          cloth,
          (i + 0.28) / n,
          "#145c30",
          (70 * big) / n + 6,
          'opacity=".5"',
        );
        out += lengthwise(
          cloth,
          (i + 0.8) / n,
          "#f3e58b",
          1.5 * big,
          'opacity=".85"',
        );
      }
      return out;
    },
  },
  ember: {
    base: "#ff8a24",
    deep: "#e2480f",
    dark: "#4d0a06",
    trim: ["#ffd84a", "#b35a00", "#fff3b8"],
    band: ["#7a1410", "#3a0503", "#ffc23c"],
    gem: "flame",
    pattern: (cloth, _spot, big) => {
      const teeth = big === 1 ? 5 : 4;
      const tooth = (u) => Math.abs(((((u * teeth) % 1) + 1) % 1) - 0.5) * 2;
      return stripesOf(cloth, 54 * big, 0, (at) => {
        const z = (add) => (u) => at(u) + tooth(u) * 22 * big + add * big;
        return (
          ribbon(cloth, z(0), z(20), "#c22a10") +
          ribbon(cloth, z(5), z(20), "#ffb52e") +
          ribbon(cloth, z(12), z(18), "#ffe873")
        );
      });
    },
  },
  royal: {
    base: "#8a3fe0",
    deep: "#5a17ad",
    dark: "#1f0546",
    trim: ["#ffd24a", "#9c6a00", "#fff1b0"],
    band: ["#ffcf3f", "#9c6a00", "#a56f00"],
    gem: "ruby",
    pattern: (cloth, _spot, big) =>
      stripesOf(cloth, 62 * big, 0, (at) => {
        const v = at(0);
        const inside = v > -20 && v < cloth.length;
        const n = inside
          ? Math.max(
              2,
              Math.round(cloth.width(Math.max(0, v + 45 * big)) / (24 * big)),
            )
          : 0;
        let row = "";
        for (let i = 0; i <= n; i++)
          row += place(
            cloth,
            (i + 0.5) / n,
            v + 46 * big,
            8 * big,
            0,
            diamond("#ffd95c", "#a06c00", "#fff3b5"),
          );
        return (
          ribbon(cloth, at, (u) => at(u) + 29 * big, "#a56f00") +
          ribbon(
            cloth,
            (u) => at(u) + 2 * big,
            (u) => at(u) + 27 * big,
            "#f8bd2c",
          ) +
          ribbon(
            cloth,
            (u) => at(u) + 17 * big,
            (u) => at(u) + 23 * big,
            "#ffe27a",
          ) +
          across(
            cloth,
            (u) => at(u) + 8 * big,
            "#b67c08",
            1.5 * big,
            `stroke-dasharray="${4 * big} ${4 * big}"`,
          ) +
          row
        );
      }),
  },
  shadow: {
    base: "#5b5b74",
    deep: "#33334a",
    dark: "#07070f",
    trim: ["#9d7bff", "#3f2a86", "#dccfff"],
    band: ["#17171f", "#050508", "#9d7bff"],
    gem: "eye",
    pattern: (cloth, spot) =>
      sky(
        STAR_SPOTS[spot],
        cloth,
        (i) =>
          i % 2
            ? moon("#44445c", "#737390", "#8a8aa8")
            : star("#44445c", "#737390", "#505069"),
        () => twinkle("#9d8fd0"),
      ),
  },
  // The three reward outfits (not sold in the shop, see catalog.ts).
  elder: {
    base: "#3f8a4e",
    deep: "#1f5a33",
    dark: "#06210f",
    trim: ["#c98a4b", "#6b3d14", "#f2cf9a"],
    band: ["#5a3416", "#2a1505", "#f2cf9a"],
    gem: "clover",
    // Falling leaves, some autumn gold among the green.
    pattern: (cloth, spot) =>
      sky(
        STAR_SPOTS[spot],
        cloth,
        (i) =>
          i % 2
            ? clover("#e3a93a", "#7a4a0e")
            : clover("#8fd36a", "#1f5a2a"),
        () => bead("#b7e39a").replace('r="1"', 'r=".5"'),
      ),
  },
  jester: {
    base: "#e0353f",
    deep: "#a5141f",
    dark: "#3d0309",
    trim: ["#ffd24a", "#9c6a00", "#fff1b0"],
    band: ["#1d1d2b", "#07070d", "#ffd24a"],
    gem: "ruby",
    // Harlequin: big gold diamonds in rows, every other one dark.
    pattern: (cloth, _spot, big) =>
      spots(cloth, 38 * big, 0, (u, v, i) =>
        place(
          cloth,
          u,
          v,
          18 * big,
          0,
          i % 2
            ? `<path d="M0 -1.15L.7 0L0 1.15L-.7 0Z" fill="#ffd24a" stroke="#9c6a00" stroke-width=".07" stroke-linejoin="round"/><path d="M0 -.75L-.42 0L0 0Z" fill="#fff1b0"/>`
            : `<path d="M0 -1.15L.7 0L0 1.15L-.7 0Z" fill="#2a1d3d" stroke="#120a1f" stroke-width=".07" stroke-linejoin="round"/>`,
        ),
      ),
  },
  dragon: {
    base: "#4a1d2a",
    deep: "#260b14",
    dark: "#0a0205",
    trim: ["#ff9a2e", "#9c3a00", "#ffe08a"],
    band: ["#150409", "#050102", "#ff9a2e"],
    gem: "flame",
    // Dragon fire: flames rising, with sparks.
    pattern: (cloth, spot) =>
      sky(
        STAR_SPOTS[spot],
        cloth,
        (i) =>
          i % 2
            ? flame("#ff6a1a", "#7a1a05", "#ffd84a")
            : flame("#ffb52e", "#8c3a00", "#fff3b8"),
        () => bead("#ff9a2e").replace('r="1"', 'r=".5"'),
      ),
  },
};

/* What sits in the middle of the hat band. */
function ornament(kind, d) {
  const [metal, metalDark] = ["#ffd54a", "#8a5a00"];
  const art = {
    buckle: `<rect x="-15" y="-13" width="30" height="26" rx="4" fill="${metal}" stroke="${INK}" stroke-width="2.6"/><path d="M-12 -10H9" stroke="#fff3b0" stroke-width="2.4" stroke-linecap="round"/><rect x="-8" y="-6.5" width="16" height="13" rx="1.5" fill="${d.band[0]}" stroke="${metalDark}" stroke-width="2"/><path d="M-1 0H12" stroke="${metal}" stroke-width="3.4" stroke-linecap="round"/>`,
    moon: `<circle r="14" fill="#2b3690" stroke="${INK}" stroke-width="2.6"/><circle r="11.6" fill="none" stroke="#dfe6ff" stroke-width="1.8"/><g transform="rotate(-14) scale(8)">${moon("#fff3c4", "#c9a94e", "#fff")}</g>`,
    snow: `<circle r="14.5" fill="#eafaff" stroke="${INK}" stroke-width="2.6"/><circle r="11.8" fill="#4fb3e6"/><g transform="scale(9.6)">${snowflake("#fff")}</g>`,
    bow: `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M-4 4L-12 20L-3 16L2 21L4 4Z" fill="#f04fa4"/><path d="M0 0C-8 -15 -26 -16 -26 -4C-26 9 -10 11 0 0Z" fill="#ff8ccb"/><path d="M0 0C8 -15 26 -16 26 -4C26 9 10 11 0 0Z" fill="#ff8ccb"/><circle r="6" fill="#f04fa4"/></g><path d="M-20 -8C-16 -10 -12 -9 -9 -6M20 -8C16 -10 12 -9 9 -6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`,
    candy: `<circle r="13.5" fill="#fff" stroke="${INK}" stroke-width="2.6"/>${[0, 60, 120, 180, 240, 300].map((a) => `<path transform="rotate(${a})" d="M0 0C3 -5 8 -7 11.6 -4.2A12.2 12.2 0 0 0 5.6 -10.8C3 -8 0 -5 0 0Z" fill="#e5303c"/>`).join("")}<path d="M-8 -5.5A9.6 9.6 0 0 1 -3.5 -9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    clover: `<circle r="14" fill="#e2c27a" stroke="${INK}" stroke-width="2.6"/><circle r="10.6" fill="#3b2410"/><g transform="translate(0 .8) scale(9)">${clover("#67d56c", "#1d6b33")}</g>`,
    flame: `<g transform="translate(0 -3) scale(16)"><path d="M0 -1.15C.1 -.6 .72 -.35 .72 .3C.72 .8 .4 1 0 1S-.72 .8 -.72 .3C-.72 0 -.5 -.15 -.42 -.45C-.2 -.35 -.1 -.6 0 -1.15Z" fill="${INK}" stroke="${INK}" stroke-width=".34" stroke-linejoin="round"/>${flame("#ff6a1c", "#ff6a1c", "#ffe873")}</g>`,
    ruby: `<g transform="scale(1.1)"><path d="M0 -15L13 0L0 15L-13 0Z" fill="#fff1b0" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 -10.5L9 0L0 10.5L-9 0Z" fill="#e0243f"/><path d="M0 -10.5L-9 0L-2 -1Z" fill="#ff8d9c"/><path d="M0 10.5L9 0L2 1Z" fill="#8c0c24"/></g>`,
    eye: `<path d="M0 -14L13 0L0 14L-13 0Z" fill="#2a1d55" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 -10L9.5 0L0 10L-9.5 0Z" fill="#9d7bff"/><path d="M0 -10L-9.5 0L-2 0Z" fill="#dccfff"/><path d="M0 10L9.5 0L2 0Z" fill="#5f3fc4"/>`,
  }[kind];
  return `<g transform="translate(${BUCKLE[0]} ${BUCKLE[1]}) rotate(9)">${art}</g>`;
}

/* The edging: a strip of trim along `points`, a darker line and stitches. */
const edging = (points, d, width) =>
  `<path d="${line(points)}" fill="none" stroke="${d.trim[1]}" stroke-width="${width * 2 + 2.4}" stroke-linejoin="round"/>` +
  `<path d="${line(points)}" fill="none" stroke="${d.trim[0]}" stroke-width="${width * 2}" stroke-linejoin="round"/>`;
const stitches = (points, color, width = 1.5) =>
  `<path d="${line(points)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="5 4.2" stroke-linecap="round"/>`;

const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`;
const cloth = (id, inside) =>
  `<g clip-path="url(#${id})"><g style="isolation:isolate">${inside}</g></g>`;
const fillOf = (d) => `<rect width="${W}" height="${H}" fill="url(#${d})"/>`;
const fade = (id, from, to, x2 = 0.25) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${id === "gh" ? 250 : 230}" y1="${id === "gh" ? 20 : 440}" x2="${id === "gh" ? 250 + 480 * x2 : 350}" y2="${id === "gh" ? 340 : 640}"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

function page(defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * SHARP}" height="${H * SHARP}"><defs>${FILTERS}${defs}</defs>${body}</svg>`;
}

function hat(d) {
  const bandMiddle = CROWN_BASE.map((p, i) => [
    (p[0] * 1 + BAND_TOP[i][0]) / 2,
    (p[1] + BAND_TOP[i][1]) / 2,
  ]);
  const toward = (points, k) =>
    points.map((p, i) => [
      p[0] + (bandMiddle[i][0] - p[0]) * k,
      p[1] + (bandMiddle[i][1] - p[1]) * k,
    ]);
  return page(
    clip("cone", CONE) +
      clip("brim", BRIM) +
      clip("band", BAND) +
      clip("tip", TIP) +
      fade("gh", d.base, d.deep),
    [
      cloth(
        "cone",
        [
          fillOf("gh"),
          d.pattern(HAT_CLOTH, "hat", 1),
          hatShade(d.dark),
          // The band, with its own light and shade
          shadow(
            shape(
              BAND_TOP,
              back(BAND_TOP).map(([x, y]) => [x, y - 8]),
            ),
            d.dark,
            0.55,
            2,
          ),
          `<g clip-path="url(#band)"><path d="${BAND}" fill="${d.band[0]}"/>` +
            light(toward(BAND_TOP, 0.5), 6, 0.2, 2) +
            shadow(
              shape(
                smooth([
                  [334, 250],
                  [326, 290],
                ]),
                [
                  [400, 340],
                  [420, 240],
                ],
              ),
              d.dark,
              0.7,
              3,
            ) +
            light(bandMiddle.slice(0, 18), 12, 0.28, 5) +
            "</g>",
          `<path d="${line(BAND_TOP)}" fill="none" stroke="${d.band[1]}" stroke-width="2.6"/>`,
        ].join(""),
      ),
      cloth(
        "brim",
        [fillOf("gh"), edging(BRIM_RIM, d, 8), brimShade(d.dark)].join(""),
      ),
      // Ink
      brush(CONE_LEFT, [4.4, 5.2, 5.6, 5.4, 5.4]),
      brush(TIP_TOP, [5.4, 6, 6, 5, 1.6]),
      brush(TIP_LOW, [4.6, 5.6, 5.4, 4.6, 1.6]),
      brush(CONE_RIGHT, [4, 4.6, 5.4, 4.8, 1.4]),
      brush(CROWN, [2.4, 4.2, 4.8, 4.8, 5, 5, 4.6, 2.2]),
      brush(BRIM_LEFT, [2, 5.4, 4.6, 3.6]),
      brush(BRIM_EYE, [3.4, 3.6, 3]),
      brush(BRIM_CURL, [2.4, 2, 2, 3]),
      brush(BRIM_FRONT, [3, 2.4, 4, 4.4, 3.4]),
      brush(BRIM_UNDER, [3, 3.6, 2.4]),
      brush(BRIM_NOTCH, [2.4, 3.4, 4]),
      brush(BRIM_LOW, [4.4, 4.6, 3.6, 2]),
      ornament(d.gem, d),
    ].join(""),
  );
}

function robe(d) {
  const down = (points, k) => points.map(([x, y]) => [x, y + k]);
  const panel = (id, map, spot, shade) =>
    cloth(id, fillOf("gr") + d.pattern(map, spot, 0.62) + shade);
  const zip = (y1, y2, x1, x2) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="11.5"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${d.trim[0]}" stroke-width="6"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${d.trim[1]}" stroke-width="6" stroke-dasharray="1.6 2.2"/>`;
  return page(
    clip("chest", CHEST) +
      clip("back", BACK) +
      clip("sleeve", SLEEVE) +
      clip("arm", ARM) +
      clip("cl", COLLAR_L) +
      clip("cr", COLLAR_R) +
      clip("kl", CUFF_L) +
      clip("kr", CUFF_R) +
      fade("gr", d.base, d.deep) +
      `<mask id="hands" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><g fill="#000">${HANDS.join("")}</g></mask>`,
    [
      `<g mask="url(#hands)">`,
      panel(
        "back",
        CHEST_CLOTH,
        "chest",
        `<rect width="${W}" height="${H}" fill="${d.dark}" opacity=".72" style="mix-blend-mode:multiply"/>`,
      ),
      `<path d="${LINING}" fill="${d.deep}"/><path d="${LINING}" fill="${d.dark}" opacity=".6"/>`,
      panel(
        "chest",
        CHEST_CLOTH,
        "chest",
        [
          edging(HEM, d, 6.5),
          // Soft folds, the shade of the arm, and light on the left
          crease(
            [
              [338, 452],
              [326, 478],
              [318, 508],
            ],
            d.dark,
            8,
          ),
          crease(
            [
              [274, 548],
              [268, 574],
              [258, 598],
            ],
            d.dark,
            7,
          ),
          shadow(
            shape(COLLAR_L_LOW, back(down(COLLAR_L_LOW, 7))),
            d.dark,
            0.6,
            2,
          ),
          shadow(
            shape(COLLAR_R_LOW, back(down(COLLAR_R_LOW, 8))),
            d.dark,
            0.6,
            2,
          ),
          shadow(
            shape(
              smooth([
                [340, 460],
                [335, 490],
                [326, 530],
                [314, 566],
                [300, 590],
                [272, 614],
              ]),
              [
                [300, 650],
                [430, 650],
                [430, 460],
              ],
            ),
            d.dark,
            0.74,
            2,
          ),
          shadow(shape(HAND_LOW, down(back(HAND_LOW), 9)), d.dark, 0.5, 2),
          light(
            smooth([
              [190, 456],
              [203, 472],
              [212, 494],
            ]),
            8,
            0.6,
            2,
          ),
          light(
            smooth([
              [203, 540],
              [202, 566],
              [204, 586],
            ]),
            8,
            0.55,
            2,
          ),
          light(
            smooth([
              [216, 462],
              [226, 472],
              [228, 482],
            ]),
            12,
            0.25,
            5,
          ),
          light(
            smooth([
              [268, 470],
              [288, 462],
              [306, 462],
            ]),
            14,
            0.2,
            5,
          ),
        ].join(""),
      ),
      zip(476, 493, 239, 240),
      zip(580, 600, 242, 242),
      brush(
        smooth([
          [222.5, 535],
          [224, 543],
          [225, 551],
        ]),
        [3, 2, 1],
      ),
      cloth(
        "cl",
        `<rect width="${W}" height="${H}" fill="${d.trim[0]}"/>` +
          shadow(
            shape(
              [
                [184, 440],
                [236, 440],
                [238, 466],
              ],
              smooth([
                [224, 449],
                [206, 446],
                [186, 444],
              ]),
            ),
            d.trim[1],
            0.5,
            1,
          ) +
          light(
            smooth([
              [176, 442],
              [190, 446],
              [206, 447],
            ]),
            4,
            0.6,
            1,
          ),
      ),
      cloth(
        "cr",
        `<rect width="${W}" height="${H}" fill="${d.trim[0]}"/><rect width="${W}" height="${H}" fill="${d.trim[1]}" opacity=".35"/>` +
          shadow(
            shape(
              [
                [248, 440],
                [345, 415],
                [345, 434],
              ],
              smooth([
                [320, 437],
                [290, 442],
                [262, 448],
                [244, 460],
              ]),
            ),
            d.trim[1],
            0.65,
            2,
          ),
      ),
      stitches(
        COLLAR_L_LOW.slice(6, -6).map(([x, y]) => [x + 0.6, y - 5]),
        d.trim[1],
        1.1,
      ),
      stitches(
        COLLAR_R_LOW.slice(6, -4).map(([x, y]) => [x - 0.8, y - 5.5]),
        d.trim[1],
        1.1,
      ),
      panel(
        "sleeve",
        SLEEVE_CLOTH,
        "sleeve",
        [
          shadow(
            shape(
              smooth([
                [199, 470],
                [194, 490],
                [186, 520],
                [178, 556],
                [172, 600],
              ]),
              [
                [200, 620],
                [215, 470],
              ],
            ),
            d.dark,
            0.7,
            2,
          ),
          light(
            SLEEVE_OUT.map(([x, y]) => [x + 6, y]),
            11,
            0.68,
            3,
          ),
        ].join(""),
      ),
      // Ink under the arm
      brush(
        smooth([
          [235, 443],
          [236.5, 454],
          [237.5, 466],
        ]),
        [1.4, 1.4, 1.4],
      ),
      brush(COLLAR_L_LOW, [3, 4, 4, 3.4]),
      brush(COLLAR_R_LOW, [3.4, 4, 4, 4, 3.4]),
      brush(
        smooth([
          [222, 444],
          [230, 453],
          [237, 465],
        ]),
        [3, 3, 3],
      ),
      brush(
        smooth([
          [250, 445],
          [245, 452.5],
          [240, 464],
        ]),
        [3, 3, 3],
      ),
      brush(
        [
          [171, 437.5],
          [175, 444],
          [180, 452],
        ],
        [3, 3.6, 3.6],
      ),
      brush(CHEST_LEFT_TOP, [3.4, 4, 4, 4]),
      brush(CHEST_LEFT_LOW, [3.4, 4, 4.4]),
      brush(HEM, [4.4, 4, 4, 4.4, 4.4, 4]),
      brush(SLEEVE_OUT, [3.8, 4.6, 5, 4.4]),
      brush(SLEEVE_UNDER, [3.4, 4.6, 4.6, 4]),
      brush(
        smooth([
          [194, 527],
          [187, 550],
          [174, 586],
        ]),
        [3.4, 2.6, 0.6],
      ),
      brush(BACK_TOP, [3, 3.6, 3.6]),
      brush(BACK_EDGE, [4, 4.4, 4.6, 4.6]),
      "</g>",
      // Left cuff
      cloth(
        "kl",
        `<rect width="${W}" height="${H}" fill="${d.trim[0]}"/>` +
          shadow("M172 590H192V630H170Z", d.trim[1], 0.6, 2) +
          light(
            [
              [149, 600],
              [150, 612],
            ],
            6,
            0.7,
            1,
          ),
      ),
      brush(SLEEVE_END, [4, 4, 4]),
      brush(CUFF_L_EDGE, [3.4, 3.4, 3.2, 2.6]),
      brush(
        [
          [146.5, 601],
          [146.5, 606],
          [148.5, 612],
        ],
        [4, 4, 3],
      ),
      brush(
        smooth([
          [184.5, 607],
          [186, 621],
          [178, 623.5],
          [174, 614],
        ]),
        [4, 3.6, 3, 1.5],
      ),
      // The arm in front
      panel(
        "arm",
        ARM_CLOTH,
        "arm",
        [
          shadow(
            shape(
              smooth([
                [368, 420],
                [376, 450],
                [383, 490],
                [388, 530],
                [387, 560],
                [378, 580],
                [360, 592],
                [328, 597],
              ]),
              [
                [320, 625],
                [420, 625],
                [420, 420],
              ],
            ),
            d.dark,
            0.72,
            2,
          ),
          light(
            smooth([
              [349, 434],
              [347, 460],
              [352, 484],
              [361, 508],
              [367, 524],
            ]),
            10,
            0.62,
            3,
          ),
          light(
            smooth([
              [352, 570],
              [364, 563],
              [372, 552],
            ]),
            6,
            0.25,
            3,
          ),
          crease(
            [
              [364, 546],
              [376, 556],
              [390, 560],
            ],
            d.dark,
            7,
          ),
          crease(
            [
              [354, 560],
              [362, 574],
              [374, 586],
            ],
            d.dark,
            7,
          ),
        ].join(""),
      ),
      brush(ARM_IN, [4, 4.4, 4.6, 4.4]),
      brush(ELBOW, [4.4, 4.6, 4.4]),
      brush(ARM_FOLD, [4.4, 4, 3, 0.8]),
      brush(ARM_OUT, [4, 4.6, 5, 5.2, 5]),
      brush(ARM_LOW, [4.8, 4.4, 4.2, 3.6]),
      // Right cuff and its opening
      cloth(
        "kr",
        `<rect width="${W}" height="${H}" fill="${d.trim[0]}"/>` +
          shadow("M300 596H340V625H300Z", d.trim[1], 0.7, 3),
      ),
      `<path d="${CUFF_R_HOLE}" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
      brush(CUFF_R_OUT, [3.4, 3.8, 3.8, 3.6, 4, 3.6]),
      // Zipper pull
      `<circle cx="237.7" cy="471" r="5.6" fill="${d.trim[0]}" stroke="${INK}" stroke-width="3"/><path d="M234.6 470.2A3.4 3.4 0 0 1 237 467.9" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    ].join(""),
  );
}

/* ---- Save -------------------------------------------------------------------- */
const wanted = process.argv.slice(2);
const keys = Object.keys(DESIGNS).filter(
  (key) => !wanted.length || wanted.includes(key),
);
for (const key of keys) {
  const pictures = [];
  for (const [kind, draw] of [
    ["hat", hat],
    ["robe", robe],
  ]) {
    const picture = await sharp(Buffer.from(draw(DESIGNS[key])), {
      limitInputPixels: false,
    })
      .resize(W, H, { kernel: "lanczos3" })
      .png()
      .toBuffer();
    pictures.push({ input: picture });
    await sharp(picture)
      .webp({ quality: 92, alphaQuality: 100, smartSubsample: true })
      .toFile(`${OUT}/${kind}-${key}.webp`);
  }
  if (key === "classic")
    await sharp(`${OUT}/frog.png`)
      .composite(pictures)
      .png({ compressionLevel: 9 })
      .toFile(`${OUT}/frog-classic.png`);
  console.log("Saved", key);
}
