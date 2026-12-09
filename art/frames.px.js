// Shot atlas: one 160x90 frame per shot type (seeded shots).
// Build: node <pxl>/bin/pxl.js build art/frames.px.js --out art/out
pal({
  k: "#14121c", n: "#1f1d33", N: "#33325a", v: "#55507e",
  B: "#3f6aa0", b: "#8ab4f8", y: "#cfe2ff",
  o: "#c4703a", s: "#e8b04a", S: "#f6d88a", w: "#f1ead8",
  G: "#2f5f4c", g: "#6fc3a0", d: "#a8e0c0",
  R: "#7a2e2e", r: "#d4574a", p: "#c58af0",
  T: "#a86a52", t: "#e0a988", h: "#3a2a2a",
  C: "#262f48", c: "#3b4a6b", e: "#7a7a8a", E: "#4a4a58",
})
ramps("knNvy", "kCcey", "khTtS", "kGgd", "kRrS")

const W = 160, H = 90

// A standing figure seen from the front; (x, y) is between the feet, h its height.
function person(c, x, y, h, coat = "c", skin = "t", hair = "h") {
  const head = Math.max(1, Math.round(h * 0.15))
  const sw = Math.max(1, Math.round(h * 0.14))      // half shoulder width
  const top = y - h
  const waist = top + head + Math.round(h * 0.38)
  c.rect(x - sw, top + head, sw * 2 + 1, waist - top - head, coat)
  const leg = Math.max(1, Math.round(sw * 0.7))
  c.rect(x - leg, waist, leg, y - waist, "C")
  c.rect(x + 1, waist, leg, y - waist, "C")
  if (h >= 16) {
    c.ellipse(x, top + head / 2, Math.round(head * 0.45), Math.round(head / 2), skin)
    c.rect(x - Math.round(head * 0.45), top, Math.round(head * 0.9) + 1, Math.max(1, Math.round(head / 3)), hair)
  } else {
    c.rect(x, top, 1, head, skin)
  }
}

function sky(c, keys, y1 = 60) { c.grad(0, 0, W, y1, keys) }

// 1 Campo lunghissimo: the place is the subject, the man a dot on the road.
scene("campo-lunghissimo", { w: W, h: H, bg: "n" },
  (c) => {
    sky(c, "NvoS", 58)
    c.circ(118, 50, 7, "S")
    c.poly([0, 58, 22, 40, 40, 50, 64, 30, 90, 52, 112, 38, 140, 52, 160, 44, 160, 60, 0, 60], "v")
    c.poly([0, 60, 30, 52, 70, 57, 110, 50, 160, 58, 160, 64, 0, 64], "G")
    c.grad(0, 62, W, 28, "Gg", "v")
    c.poly([76, 62, 84, 62, 120, 90, 40, 90], "o")
    c.poly([79, 62, 81, 62, 82, 90, 78, 90], "S")
    person(c, 88, 72, 7, "k", "k")
    c.line(89, 72, 93, 73, "R")
  })

// 2 Piano americano: from the knees up, to keep the holster in shot.
scene("piano-americano", { w: W, h: H, bg: "n" },
  (c) => {
    sky(c, "NvoS", 78)
    c.rect(0, 78, W, 12, "R")
    c.poly([0, 78, 14, 66, 30, 74, 46, 62, 60, 78], "v")
    c.rect(62, 62, 15, 28, "C"); c.rect(83, 62, 15, 28, "C")         // legs to the knees
    c.poly([56, 28, 104, 28, 100, 64, 60, 64], "c")                   // coat
    c.poly([72, 28, 88, 28, 84, 50, 76, 50], "w")                     // shirt
    c.rect(60, 58, 40, 4, "h"); c.rect(78, 58, 4, 4, "s")             // belt, buckle
    c.rect(96, 60, 8, 14, "h"); c.rect(99, 58, 3, 4, "e")             // holster, grip
    c.poly([50, 30, 57, 28, 58, 62, 51, 62], "C"); c.rect(50, 62, 6, 5, "t")   // arms, hands
    c.poly([103, 28, 110, 30, 109, 60, 102, 60], "C"); c.rect(103, 60, 6, 5, "t")
    c.rect(76, 22, 8, 7, "T")                                         // neck
    c.ellipse(80, 15, 8, 10, "t")
    c.rect(72, 16, 16, 3, "T")                                        // brim shadow
    c.px(76, 17, "k"); c.px(84, 17, "k"); c.hline(78, 21, 4, "T")
    c.ellipse(80, 7, 16, 2, "h"); c.rect(72, 0, 16, 7, "h"); c.hline(72, 5, 16, "R")  // hat
  })

// 3 Primo piano: head and shoulders, the face fills the frame.
scene("primo-piano", { w: W, h: H, bg: "n" },
  (c) => {
    c.circ(28, 22, 9, "N"); c.circ(134, 30, 12, "N"); c.circ(120, 70, 6, "N"); c.circ(18, 66, 7, "N")
    c.poly([22, 90, 34, 72, 62, 66, 98, 66, 126, 72, 138, 90], "c")
    c.poly([66, 66, 94, 66, 80, 84], "w")
    c.rect(70, 52, 20, 16, "T")
    c.ellipse(80, 38, 20, 24, "t")
    c.ellipse(80, 15, 21, 9, "h"); c.rect(59, 14, 5, 16, "h"); c.rect(96, 14, 5, 16, "h")
    c.rect(66, 32, 8, 3, "w"); c.rect(86, 32, 8, 3, "w")
    c.rect(69, 32, 3, 3, "h"); c.rect(89, 32, 3, 3, "h")
    c.hline(65, 28, 10, "h"); c.hline(85, 28, 10, "h")
    c.line(80, 36, 78, 44, "T"); c.hline(78, 45, 4, "T")
    c.hline(74, 51, 12, "R"); c.hline(76, 52, 8, "T")
    c.rect(96, 30, 4, 22, "T")
  })

// 4 Dettaglio: a single eye, nothing else.
scene("dettaglio", { w: W, h: H, bg: "t" },
  (c) => {
    c.grad(0, 0, W, H, "tT", "v")
    c.poly([10, 22, 60, 8, 110, 8, 150, 20, 150, 26, 110, 16, 60, 16, 10, 28], "h")   // brow
    c.ellipse(80, 50, 46, 18, "T")
    c.ellipse(80, 50, 42, 15, "w")
    c.circ(80, 50, 14, "B"); c.circ(80, 50, 10, "b"); c.circ(80, 50, 6, "k")
    c.rect(84, 44, 3, 3, "y")
    c.poly([34, 50, 60, 34, 100, 34, 126, 50, 100, 36, 60, 36], "k")              // upper lid line
    for (const x of [46, 58, 70, 82, 94, 106, 116]) {
      const lift = x > 60 && x < 100 ? 4 : 0
      c.line(x, 38 - lift, x - 3, 30 - lift, "k")
    }
    c.hline(46, 64, 68, "T")
  })

// 5 Dall'alto: straight down on someone standing on a tiled floor.
scene("dallalto", { w: W, h: H, bg: "e" },
  (c) => {
    for (let x = 0; x < W; x += 16) for (let y = 0; y < H; y += 16) if (((x + y) / 16) % 2 === 0) c.rect(x, y, 16, 16, "E")
    c.ellipse(90, 52, 18, 9, "k")                                     // cast shadow
    c.ellipse(80, 45, 18, 9, "c")                                     // shoulders
    c.ellipse(64, 47, 4, 3, "t"); c.ellipse(96, 47, 4, 3, "t")
    c.circ(80, 44, 8, "h"); c.circ(78, 42, 3, "T")
    c.ellipse(80, 54, 7, 2, "C")
  })

// 6 Dal basso: the camera on the ground looks up; walls lean in, the figure towers.
scene("dal-basso", { w: W, h: H, bg: "b" },
  (c) => {
    c.grad(0, 0, W, H, "yb", "v")
    c.poly([0, 0, 44, 0, 30, 90, 0, 90], "N"); c.poly([116, 0, 160, 0, 160, 90, 130, 90], "N")
    for (let i = 0; i < 6; i++) { c.rect(14 - i, 8 + i * 14, 6, 7, "s"); c.rect(140 + i, 8 + i * 14, 6, 7, "s") }
    c.poly([50, 90, 70, 50, 80, 50, 76, 90], "C"); c.poly([84, 90, 80, 50, 90, 50, 110, 90], "C")   // legs
    c.poly([62, 54, 98, 54, 92, 24, 68, 24], "c")
    c.poly([58, 56, 66, 26, 68, 28, 64, 58], "C"); c.poly([102, 56, 94, 26, 92, 28, 96, 58], "C")
    c.rect(76, 18, 8, 7, "T"); c.ellipse(80, 13, 6, 7, "t"); c.ellipse(80, 19, 6, 2, "T")
    c.ellipse(80, 8, 6, 3, "h")
  })

// 7 Angolo olandese: the horizon tilts and so does the world.
sprite("_dutch", { w: 200, h: 140, angle: 16 },
  (c) => {
    c.grad(0, 0, 200, 90, "nNv", "v")
    c.rect(0, 90, 200, 50, "E")
    c.rect(20, 30, 44, 60, "C"); c.rect(140, 20, 40, 70, "C")
    for (let y = 38; y < 84; y += 12) { c.rect(28, y, 8, 6, "s"); c.rect(48, y, 8, 6, "N"); c.rect(150, y - 8, 8, 6, "s") }
    c.rect(118, 36, 3, 54, "k"); c.rect(114, 34, 11, 4, "k"); c.circ(119, 40, 3, "S")
    person(c, 96, 112, 58, "c", "t")
  })
scene("angolo-olandese", { w: W, h: H, bg: "n" }, stamp("_dutch", -36, -50))

// 8 Panoramica: the camera turns on its axis; the frame sweeps the horizon.
scene("panoramica", { w: W, h: H, bg: "n" },
  (c) => {
    sky(c, "NvoS", 60)
    c.poly([0, 60, 18, 36, 34, 48, 54, 26, 76, 46, 98, 30, 124, 48, 144, 34, 160, 46, 160, 62, 0, 62], "v")
    c.rect(0, 60, W, 30, "G")
    c.box(14, 20, 62, 36, "S")
    c.box(84, 20, 62, 36, "E")
    c.arc(80, 140, 104, 248, 292, "S")
    c.poly([118, 41, 124, 43, 119, 47], "S")
    c.rect(74, 74, 12, 7, "k"); c.rect(84, 76, 5, 3, "E"); c.line(80, 81, 72, 90, "k"); c.line(80, 81, 88, 90, "k")
  })

// 9 Carrellata laterale: the camera rides a dolly on rails beside a walking figure.
function arrowRight(c, x, y, len, key) {
  c.hline(x, y, len, key)
  c.poly([x + len, y - 3, x + len + 4, y, x + len, y + 3], key)
}
scene("carrellata-laterale", { w: W, h: H, bg: "N" },
  (c) => {
    c.rect(0, 0, W, 60, "n")
    for (let x = 4; x < W; x += 26) { c.rect(x, 14, 14, 20, "v"); c.hline(x - 6, 24, 4, "N"); c.hline(x - 8, 28, 5, "N") }
    c.rect(0, 60, W, 30, "E")
    for (let x = 2; x < W; x += 8) c.rect(x, 84, 4, 3, "h")
    c.hline(0, 83, W, "e"); c.hline(0, 87, W, "e")
    c.rect(20, 74, 26, 8, "k"); c.circ(25, 83, 2, "e"); c.circ(41, 83, 2, "e")      // dolly
    c.rect(31, 58, 3, 16, "k"); c.rect(24, 50, 16, 9, "k"); c.rect(40, 52, 4, 5, "E") // camera
    person(c, 104, 84, 44, "c", "t")
    c.line(98, 60, 92, 84, "C"); c.line(110, 60, 116, 84, "C")                         // stride
    arrowRight(c, 24, 44, 18, "S"); arrowRight(c, 96, 36, 18, "S")
  })

// 10 Inseguimento a mano: running after someone down an alley, the camera shakes.
scene("inseguimento-a-mano", { w: W, h: H, bg: "n" },
  (c) => {
    c.poly([0, 0, 60, 36, 60, 70, 0, 90], "N"); c.poly([160, 0, 100, 36, 100, 70, 160, 90], "N")
    c.poly([0, 90, 60, 70, 100, 70, 160, 90], "E")
    c.rect(60, 30, 40, 40, "v")
    c.rect(66, 36, 28, 22, "S")
    person(c, 84, 82, 46, "E", "E", "E")                             // ghost of the last frame
    person(c, 80, 80, 46, "k", "h")
    c.line(74, 58, 66, 66, "C"); c.line(86, 58, 92, 52, "C")
    for (const [x, y] of [[4, 6], [144, 6], [4, 74], [144, 74]]) {
      c.hline(x, y > 40 ? y + 9 : y, 12, "w"); c.vline(x > 80 ? x + 11 : x, y, 10, "w")
    }
  })

// 11 Dolly zoom: the figure keeps its size while the corridor stretches behind it.
scene("dolly-zoom", { w: W, h: H, bg: "N" },
  (c) => {
    c.poly([0, 0, 64, 26, 64, 62, 0, 90], "n"); c.poly([160, 0, 96, 26, 96, 62, 160, 90], "n")
    c.poly([0, 90, 64, 62, 96, 62, 160, 90], "E"); c.poly([0, 0, 160, 0, 96, 26, 64, 26], "k")
    c.rect(64, 26, 32, 36, "v")
    c.box(56, 18, 48, 52, "S"); c.box(64, 26, 32, 36, "o")
    for (const [x, y, dx, dy] of [[56, 18, -1, -1], [103, 18, 1, -1], [56, 69, -1, 1], [103, 69, 1, 1]]) c.line(x, y, x + dx * 8, y + dy * 8, "S")
    person(c, 80, 86, 50, "c", "t")
  })

// 12 Ripresa aerea: from a drone, fields, a river and a car on the road.
scene("ripresa-aerea", { w: W, h: H, bg: "g" },
  (c) => {
    c.rect(0, 0, 70, 40, "d"); c.rect(96, 52, 64, 38, "d"); c.rect(100, 0, 60, 30, "G")
    for (let y = 2; y < 40; y += 4) c.hline(0, y, 70, "g")
    c.curve([0, 70, 40, 60, 70, 74, 110, 50, 160, 56], "B", { width: 9 })
    c.curve([0, 70, 40, 60, 70, 74, 110, 50, 160, 56], "b", { width: 4 })
    c.line(84, 0, 84, 90, "e", 5); c.vline(84, 0, 90, "S")
    c.rect(82, 24, 5, 8, "r"); c.rect(83, 26, 3, 3, "y")
    for (const [x, y] of [[112, 8], [124, 14], [140, 6], [150, 20], [130, 24], [16, 50], [28, 80], [50, 84]]) { c.circ(x, y, 5, "G"); c.circ(x - 1, y - 1, 2, "g") }
    c.rect(20, 10, 12, 8, "w"); c.rect(20, 8, 12, 3, "r")
  })

// 13 Campo e controcampo: over the shoulder, then the reverse.
sprite("_ots", { w: 79, h: 90 },
  (c) => {
    c.rect(0, 0, 79, 90, "n")
    c.circ(60, 20, 6, "N")
    c.poly([34, 90, 40, 70, 54, 64, 70, 70, 76, 90], "c"); c.rect(50, 52, 8, 13, "T")
    c.ellipse(54, 40, 13, 16, "t"); c.ellipse(56, 26, 13, 6, "h"); c.rect(64, 26, 4, 14, "h")
    c.rect(44, 38, 3, 3, "h"); c.rect(55, 38, 2, 3, "h"); c.hline(46, 49, 6, "R")
    c.ellipse(4, 62, 18, 34, "k"); c.ellipse(8, 22, 12, 15, "h")      // listener's back
  })
sprite("_ots_rev", { base: "_ots", flip: "x", swap: { c: "R", h: "o", t: "T", T: "h" } })
scene("campo-e-controcampo", { w: W, h: H, bg: "k" }, stamp("_ots", 0, 0), stamp("_ots_rev", 81, 0))

// 14 Raccordo sul movimento: the hand starts the gesture in the wide shot and ends it in the close one.
scene("raccordo-sul-movimento", { w: W, h: H, bg: "k" },
  (c) => {
    c.rect(0, 0, 79, H, "N"); c.rect(0, 74, 79, 16, "E")
    c.rect(50, 18, 22, 56, "h"); c.rect(52, 20, 18, 52, "R"); c.circ(55, 48, 2, "s")
    person(c, 32, 80, 58, "c", "t")
    c.line(38, 44, 52, 48, "c", 3); c.circ(53, 48, 2, "t")
    c.rect(81, 0, 79, H, "R"); c.rect(81, 0, 18, H, "h")
    c.rect(118, 40, 30, 8, "s"); c.circ(118, 44, 7, "S")
    c.poly([160, 30, 126, 34, 116, 38, 114, 50, 128, 56, 160, 60], "t")
    for (const y of [38, 43, 48]) c.hline(112, y, 10, "T")
    c.poly([160, 30, 150, 26, 160, 24], "c"); c.rect(150, 58, 10, 32, "c")
  })

// 15 Controluce: the sun behind the subject, only the outline is lit.
sprite("_backlit", { w: 60, h: 80, outline: "S" }, (c) => {
  person(c, 30, 80, 76, "k", "k", "k")
  c.line(22, 40, 16, 60, "k", 3); c.line(38, 40, 44, 60, "k", 3)
})
scene("controluce", { w: W, h: H, bg: "o" },
  (c) => {
    c.grad(0, 0, W, 70, "osS", "v")
    c.grad(30, -30, 100, 100, "wSs.", "r")
    c.circ(80, 32, 16, "w")
    c.rect(0, 70, W, 20, "R"); c.poly([0, 70, 40, 64, 90, 68, 160, 62, 160, 72, 0, 72], "R")
  },
  stamp("_backlit", 49, 12))

sheet("contact", [
  "campo-lunghissimo", "piano-americano", "primo-piano", "dettaglio", "dallalto",
  "dal-basso", "angolo-olandese", "panoramica", "carrellata-laterale", "inseguimento-a-mano",
  "dolly-zoom", "ripresa-aerea", "campo-e-controcampo", "raccordo-sul-movimento", "controluce",
], { pad: 2, cols: 5 })
