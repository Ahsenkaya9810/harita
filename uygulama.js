/* =====================================================================
   HARİTA ÇİZİMİ — Normalde değiştirmenize gerek yok (isimler veri.js'te).
   Gerçek bir harita değil; sokaklar, binalar ve yazılar burada çizilir.
   ===================================================================== */
(function () {
  const V = HARITA;
  const W = 390, H = 2600;
  const RENK = {
    kara: "#f2efe9", bina: "#e7e3dc", binaCizgi: "#d9d4cb", sokak: "#ffffff",
    caddeKenar: "#d6d1c7", otoyol: "#fbd77c", otoyolKenar: "#e8a93c",
    park: "#c9e8c1", parkKoyu: "#b5dcab", deniz: "#a9d3f5", mavi: "#1a73e8",
  };
  /* Yer işareti simgeleri: emoji değil, burada çizilen basit şekiller (telifsiz).
     Her simge (0,0) merkezli, yaklaşık 10x10 birim. */
  const NOKTA = {
    yemek:   ["#f2711c", `<path d="M-2.5 -5 V5 M-4 -5 V-1.5 Q-2.5 0 -1 -1.5 V-5 M2.5 5 V-5 Q4.5 -3 4 0 H2.5"/>`],
    kafe:    ["#f2711c", `<path d="M-4.5 -2 H2.5 V2.5 Q2.5 4.5 0.5 4.5 H-2.5 Q-4.5 4.5 -4.5 2.5 Z M2.5 -0.5 H4 Q5 -0.5 5 1 Q5 2.5 2.5 2.5 M-2.5 -5 V-3.5 M0 -5 V-3.5"/>`],
    eczane:  ["#e53935", `<path d="M0 -4.5 V4.5 M-4.5 0 H4.5" stroke-width="2.6"/>`],
    hastane: ["#e53935", `<path d="M-3.5 -4.5 V4.5 M3.5 -4.5 V4.5 M-3.5 0 H3.5" stroke-width="2.2"/>`],
    okul:    ["#8d6e63", `<path d="M-5 -1 L0 -5 L5 -1 M-3.5 -1.5 V4.5 H3.5 V-1.5 M-1 4.5 V1.5 H1 V4.5"/>`],
    cami:    ["#5f6b7a", `<path d="M-3.5 4.5 V1 Q-3.5 -3 0 -3.5 Q3.5 -3 3.5 1 V4.5 Z M0 -3.5 V-5.5 M5 4.5 V-4 M-5 4.5 H5"/>`],
    market:  ["#1e88e5", `<path d="M-5.5 -4 H-3.5 L-2 2 H4 L5 -2.5 H-3 M-1.5 4 h0.1 M3.5 4 h0.1" stroke-width="1.6"/>`],
    benzin:  ["#1e88e5", `<path d="M-4.5 4.5 V-4.5 H1.5 V4.5 Z M-3 -3 H0 V-0.5 H-3 Z M1.5 -1 H3.5 V3 Q3.5 4 4.5 3.5 V-2.5 L3 -4.5"/>`],
    spor:    ["#7b3fe4", `<path d="M-3 0 H3 M-3 -3 V3 M3 -3 V3 M-5 -1.5 V1.5 M5 -1.5 V1.5" stroke-width="1.8"/>`],
    kurye:   ["#da3e68", `<path d="M-4.5 -2 L0 -4.5 L4.5 -2 V3 L0 5 L-4.5 3 Z M-4.5 -2 L0 0 L4.5 -2 M0 0 V5"/>`],
    isyeri:  ["#5f6b7a", `<path d="M-4 5 V-5 H4 V5 Z M-2 -3 h1 M1 -3 h1 M-2 -0.5 h1 M1 -0.5 h1 M-2 2 h1 M1 2 h1" stroke-width="1.2"/>`],
    tamirci: ["#5f6b7a", `<path d="M-4 4 L1 -1 M1 -1 Q-0.5 -4.5 3 -4.5 L1.5 -3 L2 -1.5 L3.5 -1 L5 -2.5 Q5 1 1.5 -0.5" stroke-width="1.5"/>`],
    kuyumcu: ["#c9971c", `<path d="M-4.5 -1.5 L-2.5 -4 H2.5 L4.5 -1.5 L0 4.5 Z M-4.5 -1.5 H4.5 M-1.2 -4 L-1.8 -1.5 L0 4.5 L1.8 -1.5 L1.2 -4"/>`],
    hurda:   ["#8d6e63", `<path d="M0 -5 V-3 M0 3 V5 M-5 0 H-3 M3 0 H5 M-3.5 -3.5 L-2.2 -2.2 M2.2 2.2 L3.5 3.5 M3.5 -3.5 L2.2 -2.2 M-2.2 2.2 L-3.5 3.5"/><circle r="2.6"/>`],
  };

  /* tekrarlanabilir rastgele (aynı tohum = aynı harita) */
  let tohum = (V.tohum || 7) * 9973 % 2147483647;
  const r = () => ((tohum = (tohum * 16807) % 2147483647) - 1) / 2147483646;
  const ara = (a, b) => a + r() * (b - a);

  /* ---------- yol şekilleri ---------- */
  const bulvarX = (y) => 258 - 26 * (y / H) + 12 * Math.sin(y / 480);
  const kiyiBas = 1480;
  const kiyiX = (y) => {
    if (y < kiyiBas) return -999;
    const t = Math.min(1, (y - kiyiBas) / 420);
    return -25 + t * 125 + t * 14 * Math.sin(y / 160) + t * 8 * Math.sin(y / 61);
  };
  const sinirY = [H / 3, (2 * H) / 3];
  const caddeY = (i, x) => sinirY[i] + 10 - x * 0.06 + 6 * Math.sin(x / 90 + i);
  const cevreY = (x) => 1010 + x * 0.42 + 18 * Math.sin(x / 140);

  const cizgi = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
  const ornekle = (a, b, adim, f) => { const o = []; for (let t = a; t <= b; t += adim) o.push(f(t)); o.push(f(b)); return o; };

  const bulvarNok = ornekle(-20, H + 20, 20, (y) => [bulvarX(y), y]);
  const sahilNok = ornekle(kiyiBas, H + 20, 15, (y) => [Math.max(-20, kiyiX(y) + 16), y]);
  const caddeNok = [0, 1].map((i) => {
    const bas = Math.max(-20, kiyiX(sinirY[i]) + 16);
    return ornekle(bas, W + 20, 15, (x) => [x, caddeY(i, x)]);
  });
  const cevreNok = ornekle(-20, W + 20, 15, (x) => [x, cevreY(x)]);

  function yol(pts, tip) {
    const d = cizgi(pts);
    const g = { otoyol: [17, 13, RENK.otoyolKenar, RENK.otoyol], cadde: [13, 10, RENK.caddeKenar, RENK.sokak] }[tip];
    return `<path d="${d}" stroke="${g[2]}" stroke-width="${g[0]}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="${d}" stroke="${g[3]}" stroke-width="${g[1]}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  /* bir noktanın etiket/işaret için uygun olup olmadığı */
  const anaYolaYakin = (x, y, m) =>
    Math.abs(x - bulvarX(y)) < m || Math.abs(y - cevreY(x)) < m ||
    sinirY.some((_, i) => Math.abs(y - caddeY(i, x)) < m) || x < kiyiX(y) + 26;

  /* ---------- mahalle ızgaraları (her biri biraz farklı açıda) ---------- */
  let binalar = "", sokaklar = "", sokakYazi = "", kirp = "";
  const n = V.mahalleler.length;
  V.mahalleler.forEach((m, mi) => {
    const y0 = (mi * H) / n, y1 = ((mi + 1) * H) / n;
    const cx = W / 2, cy = (y0 + y1) / 2;
    const aci = [-5, 7, -3][mi % 3] + ara(-1.5, 1.5);
    const rad = (aci * Math.PI) / 180;
    const dunya = (x, y) => [cx + (x - cx) * Math.cos(rad) - (y - cy) * Math.sin(rad),
                             cy + (x - cx) * Math.sin(rad) + (y - cy) * Math.cos(rad)];

    // sokak konumları (yerel eksende)
    const xs = []; for (let x = -160; x < W + 160; x += ara(58, 82)) xs.push(x);
    const ys = []; for (let y = y0 - 260; y < y1 + 260; y += ara(52, 72)) ys.push(y);

    let b = "", s = "";
    for (let i = 0; i < xs.length - 1; i++) {
      for (let j = 0; j < ys.length - 1; j++) {
        // binalar: her adayı 2-3 sütun x 2 sıra parsele böl
        const m0 = 6, ax = xs[i] + m0, ay = ys[j] + m0, aw = xs[i + 1] - xs[i] - 2 * m0, ah = ys[j + 1] - ys[j] - 2 * m0;
        const sut = aw > 60 ? 3 : 2, sira = 2;
        for (let u = 0; u < sut; u++) for (let v = 0; v < sira; v++) {
          if (r() < 0.08) continue;
          const pw = aw / sut, ph = ah / sira;
          const w = pw - ara(1.5, 5), h = ph - ara(1.5, 7);
          const bx = ax + u * pw + (u === 0 ? 0 : pw - w - 1.5), by = ay + v * ph + (v === 0 ? 0 : ph - h - 1.5);
          b += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1"/>`;
        }
        // sokak parçaları (arada bir eksik → çıkmaz sokak hissi)
        if (r() > 0.07) s += `M${xs[i].toFixed(1)} ${ys[j].toFixed(1)} H${xs[i + 1].toFixed(1)} `;
        if (r() > 0.07) s += `M${xs[i].toFixed(1)} ${ys[j].toFixed(1)} V${ys[j + 1].toFixed(1)} `;
      }
    }

    // sokak isimleri
    const adlar = m.sokaklar.slice();
    let yaz = "", deneme = 0;
    while (adlar.length && deneme++ < 400) {
      const yatay = r() < 0.55;
      const i = 1 + Math.floor(r() * (xs.length - 3)), j = 1 + Math.floor(r() * (ys.length - 3));
      const lx = yatay ? (xs[i] + xs[i + 1]) / 2 : xs[i];
      const ly = yatay ? ys[j] : (ys[j] + ys[j + 1]) / 2;
      const [wx, wy] = dunya(lx, ly);
      if (wx < 30 || wx > W - 30 || wy < y0 + 40 || wy > y1 - 40 || anaYolaYakin(wx, wy, 38)) continue;
      const ad = adlar.shift();
      yaz += `<text class="yazi sokak" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" dy="3" text-anchor="middle"
                ${yatay ? "" : `transform="rotate(-90 ${lx.toFixed(1)} ${ly.toFixed(1)})"`}>${ad}</text>`;
    }

    const don = `transform="rotate(${aci.toFixed(2)} ${cx} ${cy})"`;
    kirp += `<clipPath id="z${mi}"><rect x="-30" y="${y0 - 4}" width="${W + 60}" height="${y1 - y0 + 8}"/></clipPath>`;
    binalar += `<g clip-path="url(#z${mi})"><g ${don}>${b}</g></g>`;
    sokaklar += `<g clip-path="url(#z${mi})"><g ${don}><path d="${s}"/></g></g>`;
    sokakYazi += `<g ${don}>${yaz}</g>`;
  });

  /* ---------- deniz ---------- */
  const kiyiNok = ornekle(kiyiBas, H + 20, 12, (y) => [kiyiX(y), y]);
  const deniz = `<path d="M-30 ${kiyiBas} ${cizgi(kiyiNok).replace("M", "L")} L-30 ${H + 30} Z" fill="${RENK.deniz}"/>`;

  /* ---------- parklar ---------- */
  const parklar = V.parklar.map((p) =>
    `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="12" fill="${RENK.park}"/>
     <path d="M${p.x + 12} ${p.y + p.h * 0.6} Q${p.x + p.w / 2} ${p.y + p.h * 0.3} ${p.x + p.w - 12} ${p.y + p.h * 0.55}"
       stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>
     <circle cx="${p.x + p.w * 0.3}" cy="${p.y + p.h * 0.3}" r="9" fill="${RENK.parkKoyu}"/>
     <circle cx="${p.x + p.w * 0.72}" cy="${p.y + p.h * 0.75}" r="11" fill="${RENK.parkKoyu}"/>`).join("");
  const parkYazi = V.parklar.filter((p) => p.ad).map((p) =>
    `<text class="yazi park-ad" x="${p.x + p.w / 2}" y="${p.y + p.h / 2 + 3}" text-anchor="middle">${p.ad}</text>`).join("");

  /* ---------- ana yol yazıları (yolu takip eder) ---------- */
  const yolYazi = (id, pts, ad, ofs) => !ad ? "" :
    `<path id="${id}" d="${cizgi(pts)}" fill="none"/>
     <text class="yazi cadde" dy="3.5"><textPath href="#${id}" startOffset="${ofs}" text-anchor="middle">${ad}</textPath></text>`;
  let anaYazi = "";
  [0.12, 0.47, 0.83].forEach((o, k) => (anaYazi += yolYazi("bv" + k, bulvarNok, V.bulvar, o * 100 + "%")));
  caddeNok.forEach((p, i) => (anaYazi += yolYazi("cd" + i, p, V.caddeler[i] || "", "30%")));
  anaYazi += yolYazi("cv", cevreNok, V.cevreYolu, "70%");
  anaYazi += yolYazi("sh", sahilNok, V.sahilYolu, "55%");

  /* ---------- mahalle adları ---------- */
  const mahYazi = V.mahalleler.map((m, mi) => {
    if (!m.ad) return "";
    const [x, oy] = [[130, -60], [120, -170], [315, -60]][mi % 3];
    const y = ((mi + 0.5) * H) / n + oy;
    return `<text class="yazi mahalle" x="${x}" y="${y}" text-anchor="middle">${m.ad}</text>`;
  }).join("");
  const denizYazi = `<text class="deniz-ad" x="30" y="${H - 260}" transform="rotate(-80 30 ${H - 260})" text-anchor="middle">${V.denizAdi || ""}</text>`;

  /* ---------- yer işaretleri ---------- */
  const noktalar = V.noktalar.map((p) => {
    const [renk, isaret] = NOKTA[p.tur] || NOKTA.market;
    const sagda = p.x < W - 120;
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="9" fill="#fff" stroke="${renk}" stroke-width="2"/>
      <g transform="translate(${p.x} ${p.y}) scale(.95)" stroke="${renk}" stroke-width="1.3" fill="none"
         stroke-linecap="round" stroke-linejoin="round">${isaret}</g>
      <text class="yazi nokta-ad" x="${p.x + (sagda ? 13 : -13)}" y="${p.y + 3.5}" fill="${renk}"
        text-anchor="${sagda ? "start" : "end"}">${p.ad}</text></g>`;
  }).join("");

  /* ---------- mavi konum noktası ---------- */
  const k = V.konum;
  const konum = k && k.goster ? `
    <circle cx="${k.x}" cy="${k.y}" r="38" fill="${RENK.mavi}" opacity=".12"/>
    <circle cx="${k.x}" cy="${k.y}" r="9" fill="${RENK.mavi}" opacity=".35">
      <animate attributeName="r" values="9;26" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".35;0" dur="2s" repeatCount="indefinite"/></circle>
    <circle cx="${k.x}" cy="${k.y}" r="9" fill="${RENK.mavi}" stroke="#fff" stroke-width="3.5"/>` : "";

  /* ---------- hepsini birleştir ---------- */
  document.getElementById("harita").innerHTML = `
  <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Ozgun, Arial, sans-serif">
    <defs>${kirp}</defs>
    <rect width="${W}" height="${H}" fill="${RENK.kara}"/>
    <g fill="${RENK.bina}" stroke="${RENK.binaCizgi}" stroke-width=".6">${binalar}</g>
    <g stroke="${RENK.sokak}" stroke-width="6" fill="none" stroke-linecap="round">${sokaklar}</g>
    ${parklar}
    ${deniz}
    ${yol(sahilNok, "cadde")}
    ${caddeNok.map((p) => yol(p, "cadde")).join("")}
    ${yol(bulvarNok, "cadde")}
    ${yol(cevreNok, "otoyol")}
    ${sokakYazi}${parkYazi}${anaYazi}${mahYazi}${denizYazi}
    ${noktalar}
    ${konum}
  </svg>`;

  /* ---------- başlangıç konumu ---------- */
  function basla() {
    const kutu = document.getElementById("kaydir");
    if (V.baslangic === "konum" && k) {
      const olcek = kutu.clientWidth / W;
      kutu.scrollTop = k.y * olcek - kutu.clientHeight / 2;
    }
  }
  requestAnimationFrame(basla);
})();
