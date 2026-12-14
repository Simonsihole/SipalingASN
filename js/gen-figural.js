/* SipalingASN — pembuat soal TIU figural (gambar SVG dibuat saat itu juga)
   Serial, analogi gambar, penalaran matriks, dan ketidaksamaan.
   Semua gambar memakai currentColor sehingga mengikuti tema terang/gelap. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TIU", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  function ulang(fn, maks) {
    for (var i = 0; i < (maks || 500); i++) {
      var v = null;
      try { v = fn(i); } catch (e) { v = null; }
      if (v) return v;
    }
    throw new Error("gagal menyusun soal");
  }

  var BG = "var(--fig-bg, #fff)";
  var NAMA_BENTUK = { 0: "lingkaran", 3: "segitiga", 4: "persegi", 5: "segi lima", 6: "segi enam", p: "tanda tambah" };
  var NAMA_ISI = ["putih", "hitam", "abu-abu"];

  function f2(x) { return Math.round(x * 100) / 100; }
  function svg(isi, label) {
    return '<svg class="fig" viewBox="0 0 100 100" role="img" aria-label="' + (label || "gambar") + '">' + isi + "</svg>";
  }
  function titikPoli(k, cx, cy, rad, rot) {
    var out = [], a0 = -90 + (rot || 0) + (k === 4 ? 45 : 0);
    for (var i = 0; i < k; i++) {
      var a = (a0 + i * 360 / k) * Math.PI / 180;
      out.push(f2(cx + rad * Math.cos(a)) + "," + f2(cy + rad * Math.sin(a)));
    }
    return out.join(" ");
  }
  /* isi: 0 putih, 1 hitam, 2 abu-abu */
  function gaya(isi, sw, garisTerang) {
    var f = isi === 1 ? 'fill="currentColor"' : isi === 2 ? 'fill="currentColor" fill-opacity="0.32"' : 'fill="' + BG + '"';
    return f + ' stroke="' + (garisTerang ? BG : "currentColor") + '" stroke-width="' + (sw || 4) + '" stroke-linejoin="round"';
  }
  function bentuk(s, cx, cy, rad, isi, o) {
    o = o || {};
    var g = gaya(isi, o.sw, o.garisTerang);
    if (s === 0) return '<circle cx="' + cx + '" cy="' + cy + '" r="' + f2(rad * 0.9) + '" ' + g + "/>";
    if (s === "p") {
      var a = rad * 0.36, b = rad * 0.95;
      var pts = [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]];
      return '<polygon points="' + pts.map(function (p) { return f2(cx + p[0]) + "," + f2(cy + p[1]); }).join(" ") + '" ' + g + "/>";
    }
    return '<polygon points="' + titikPoli(s, cx, cy, rad * (s === 4 ? 1.08 : 1), o.rot) + '" ' + g + "/>";
  }
  function mod(a, m) { return ((a % m) + m) % m; }
  function arah(v) { return v > 0 ? "searah jarum jam" : "berlawanan arah jarum jam"; }
  function baris(frames) {
    return '<div class="fig-baris">' + frames.join("") + '<span class="fig-tanya" aria-label="gambar yang dicari">?</span></div>';
  }
  /* susun pilihan gambar: satu benar + empat pengecoh unik (berdasarkan kunci keadaan) */
  function pilihanGambar(r, benar, kandidat, kunci, gambar) {
    var seen = {}; seen[kunci(benar)] = 1;
    var salah = [];
    kandidat.forEach(function (st) {
      if (!st) return;
      var k = kunci(st); if (seen[k]) return; seen[k] = 1; salah.push(st);
    });
    if (salah.length < 4) throw new Error("pengecoh gambar kurang");
    var opts = [{ t: gambar(benar), s: 5 }].concat(r.shuffle(salah).slice(0, 4).map(function (st) { return { t: gambar(st), s: 0 }; }));
    return r.shuffle(opts);
  }

  /* ================= SERIAL ================= */

  var TEPI = [[50, 11], [89, 11], [89, 50], [89, 89], [50, 89], [11, 89], [11, 50], [11, 11]];
  function gPanah(st) {
    var p = TEPI[mod(st.d, 8)];
    return svg('<g transform="rotate(' + mod(st.a, 8) * 45 + ' 50 50)"><line x1="50" y1="66" x2="50" y2="38" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><polygon points="50,25 40,41 60,41" fill="currentColor"/></g>' +
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="currentColor"/>', "anak panah dan titik");
  }

  reg("fig-serial", "serial-putar", "Serial: rotasi dan perpindahan", 2, function (r) {
    var L = [1, 2, 3, -1, -2, -3], sa = r.pick(L), sd = r.pick(L), a0 = r.int(0, 7), d0 = r.int(0, 7);
    function st(t) { return { a: mod(a0 + sa * t, 8), d: mod(d0 + sd * t, 8) }; }
    var j = st(4);
    function kunci(s) { return mod(s.a, 8) + "|" + mod(s.d, 8); }
    var kand = [{ a: j.a + 1, d: j.d }, { a: j.a - 1, d: j.d }, { a: j.a, d: j.d + 1 }, { a: j.a, d: j.d - 1 }, { a: j.a + sa, d: j.d }, { a: j.a, d: j.d + sd }, st(3), { a: j.a + 4, d: j.d }];
    return {
      q: baris([0, 1, 2, 3].map(function (t) { return gPanah(st(t)); })) + "Gambar yang tepat untuk melanjutkan pola tersebut adalah …",
      opts: pilihanGambar(r, j, r.shuffle(kand), kunci, gPanah),
      exp: "Anak panah berputar " + Math.abs(sa) * 45 + "° " + arah(sa) + " pada setiap langkah, sedangkan titik berpindah " + Math.abs(sd) + " posisi " + arah(sd) + " di sepanjang tepi kotak. Terapkan kedua perubahan itu pada gambar keempat."
    };
  });

  var KISI = [[22, 22], [50, 22], [78, 22], [22, 50], [50, 50], [78, 50], [22, 78], [50, 78], [78, 78]];
  function gHitung(st) {
    var s = "";
    for (var i = 0; i < st.c; i++) s += bentuk(st.s, KISI[i][0], KISI[i][1], 10.5, st.f, { sw: 3 });
    return svg(s, st.c + " " + NAMA_BENTUK[st.s] + " " + NAMA_ISI[st.f]);
  }

  reg("fig-serial", "serial-hitung", "Serial: jumlah, bentuk, dan isi", 2, function (r) {
    return ulang(function () {
      var step = r.pick([1, 1, 2, -1, -1, -2]);
      var c0 = step === 1 ? r.int(1, 5) : step === 2 ? 1 : step === -1 ? r.int(5, 9) : 9;
      var cyc = r.sample([0, 3, 4, "p"], r.pick([1, 2, 2, 3])), fc = r.bool(0.6) ? r.shuffle([0, 1]) : [r.int(0, 1)];
      function st(t) { return { c: c0 + step * t, s: cyc[t % cyc.length], f: fc[t % fc.length] }; }
      var j = st(4);
      function kunci(x) { return x.c + "|" + x.s + "|" + x.f; }
      function sah(x) { return x.c >= 1 && x.c <= 9 ? x : null; }
      var bentukLain = [0, 3, 4, "p"].filter(function (v) { return v !== j.s; });
      var kand = [sah({ c: j.c + 1, s: j.s, f: j.f }), sah({ c: j.c - 1, s: j.s, f: j.f }), { c: j.c, s: j.s, f: 1 - j.f }, { c: j.c, s: r.pick(bentukLain), f: j.f },
        sah({ c: j.c + step, s: j.s, f: j.f }), sah({ c: j.c - step, s: j.s, f: 1 - j.f }), sah({ c: j.c + 1, s: r.pick(bentukLain), f: j.f }), sah({ c: j.c - 1, s: j.s, f: 1 - j.f })];
      var ket = ["jumlah bentuk " + (step > 0 ? "bertambah " : "berkurang ") + Math.abs(step) + " pada setiap langkah"];
      if (cyc.length > 1) ket.push("jenis bentuk berganti berurutan (" + cyc.map(function (v) { return NAMA_BENTUK[v]; }).join(", ") + ") lalu berulang");
      if (fc.length > 1) ket.push("isi bentuk berselang-seling " + NAMA_ISI[fc[0]] + " dan " + NAMA_ISI[fc[1]]);
      return {
        q: baris([0, 1, 2, 3].map(function (t) { return gHitung(st(t)); })) + "Gambar yang tepat untuk melanjutkan pola tersebut adalah …",
        opts: pilihanGambar(r, j, r.shuffle(kand), kunci, gHitung),
        exp: U.cap(ket.join("; ")) + ". Gambar kelima berisi " + j.c + " " + NAMA_BENTUK[j.s] + " " + NAMA_ISI[j.f] + "."
      };
    });
  });

  function titikLingkar(i, rad) {
    var a = (-90 + i * 45) * Math.PI / 180;
    return f2(50 + rad * Math.cos(a)) + "," + f2(50 + rad * Math.sin(a));
  }
  function gJuring(st) {
    var s = "", i;
    for (i = 0; i < st.n; i++) {
      var k = mod(st.st + i, 8);
      s += '<path d="M50,50 L' + titikLingkar(k, 40) + " A40,40 0 0 1 " + titikLingkar(k + 1, 40) + ' Z" fill="currentColor"/>';
    }
    for (i = 0; i < 8; i++) s += '<line x1="50" y1="50" x2="' + titikLingkar(i, 40).replace(",", '" y2="') + '" stroke="currentColor" stroke-width="2"/>';
    s += '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="4"/>';
    return svg(s, "lingkaran dengan " + st.n + " juring berarsir");
  }

  reg("fig-serial", "serial-juring", "Serial: arsiran bergeser", 2, function (r) {
    var s = r.pick([1, 2, 3, -1, -2, -3]), g = r.bool(0.5) ? 1 : 0, n0 = r.int(1, 2), s0 = r.int(0, 7);
    function st(t) { return { st: mod(s0 + s * t, 8), n: n0 + g * t }; }
    var j = st(4);
    function kunci(x) { return mod(x.st, 8) + "|" + x.n; }
    function sah(x) { return x.n >= 1 && x.n <= 7 ? x : null; }
    var kand = [{ st: j.st + 1, n: j.n }, { st: j.st - 1, n: j.n }, sah({ st: j.st, n: j.n + 1 }), sah({ st: j.st, n: j.n - 1 }), { st: j.st + s, n: j.n }, st(3), sah({ st: j.st + 1, n: j.n + 1 }), { st: j.st + 4, n: j.n }];
    return {
      q: baris([0, 1, 2, 3].map(function (t) { return gJuring(st(t)); })) + "Gambar yang tepat untuk melanjutkan pola tersebut adalah …",
      opts: pilihanGambar(r, j, r.shuffle(kand), kunci, gJuring),
      exp: "Daerah berarsir bergeser " + Math.abs(s) + " juring " + arah(s) + " pada setiap langkah" + (g ? " dan bertambah satu juring" : "") + ". Gambar kelima memiliki " + j.n + " juring berarsir pada posisi lanjutannya."
    };
  });

  /* ================= ANALOGI GAMBAR ================= */

  /* [pengali jari-jari, geser pusat ke bawah] agar tinggi setiap bentuk sama (≈ 1,8 R);
     tanpa ini segi enam "kecil" tampak hampir sebesar segitiga "besar" */
  var SETARA = { 0: [1, 0], 3: [1.2, 0.3], 4: [1.179, 0], 5: [0.995, 0.095], 6: [0.9, 0] };
  function gDua(st) {
    var R = st.sz ? 40 : 26, lu = SETARA[st.o], da = SETARA[st.i], r2 = R * 0.4, cy = 50 + lu[1] * R;
    return svg(bentuk(st.o, 50, f2(cy), lu[0] * R, st.of) + bentuk(st.i, 50, f2(cy + da[1] * r2), da[0] * r2, st.ifl, { sw: 3, garisTerang: st.of === 1 }),
      NAMA_BENTUK[st.o] + " " + NAMA_ISI[st.of] + " berisi " + NAMA_BENTUK[st.i] + " " + NAMA_ISI[st.ifl]);
  }
  function kunciDua(s) { return [s.o, s.of, s.i, s.ifl, s.sz].join("|"); }
  function salin(s, ubah) { var o = { o: s.o, of: s.of, i: s.i, ifl: s.ifl, sz: s.sz }; for (var k in ubah) o[k] = ubah[k]; return o; }
  /* cocok(A, C): syarat agar perubahan A→B hanya punya satu tafsiran saat diterapkan ke C */
  var OPS = [
    { k: "of", ket: "isi bentuk luar berganti antara putih dan hitam", f: function (s) { return salin(s, { of: 1 - s.of }); },
      cocok: function (A, C) { return A.of === C.of; } },
    { k: "if", ket: "isi bentuk dalam berganti antara putih dan hitam", f: function (s) { return salin(s, { ifl: 1 - s.ifl }); },
      cocok: function (A, C) { return A.ifl === C.ifl; } },
    { k: "tukar", ket: "bentuk luar dan bentuk dalam bertukar tempat, sedangkan warna isinya tetap", f: function (s) { return s.o === s.i ? null : salin(s, { o: s.i, i: s.o }); },
      cocok: function (A, C) { return A.of !== A.ifl && C.of !== C.ifl; } },
    { k: "sz", ket: "ukuran gambar berubah (besar menjadi kecil atau sebaliknya)", f: function (s) { return salin(s, { sz: 1 - s.sz }); },
      cocok: function (A, C) { return A.sz === C.sz; } },
    { k: "sisi", ket: "jumlah sisi bentuk luar bertambah satu", f: function (s) { return s.o >= 3 && s.o <= 5 ? salin(s, { o: s.o + 1 }) : null; },
      cocok: function (A, C) { return A.i !== A.o + 1 && C.i !== C.o + 1; } }
  ];
  function terapkan(ops, s) {
    for (var i = 0; i < ops.length && s; i++) s = ops[i].f(s);
    return s;
  }

  reg("fig-analogi", "analogi-gambar", "Analogi gambar", 3, function (r) {
    return ulang(function () {
      var B = [0, 3, 4, 5, 6];
      function acak() { return { o: r.pick(B), of: r.int(0, 1), i: r.pick(B), ifl: r.int(0, 1), sz: r.int(0, 1) }; }
      var ops = r.sample(OPS, r.pick([1, 2, 2])), A = acak(), C = acak();
      var kunciOps = ops.map(function (o) { return o.k; });
      if (kunciOps.indexOf("tukar") >= 0 && kunciOps.indexOf("sisi") >= 0) return null;
      if (!ops.every(function (o) { return o.cocok(A, C); })) return null;
      var Bt = terapkan(ops, A), D = terapkan(ops, C);
      if (!Bt || !D || kunciDua(A) === kunciDua(C) || A.o === C.o) return null;
      var kand = [C, Bt, A];
      ops.forEach(function (op) { kand.push(op.f(C)); });
      OPS.forEach(function (op) { if (ops.indexOf(op) < 0) { kand.push(op.f(D)); } });
      return {
        q: '<div class="fig-baris">' + gDua(A) + '<span class="fig-op">:</span>' + gDua(Bt) + '<span class="fig-op">=</span>' + gDua(C) + '<span class="fig-op">:</span><span class="fig-tanya">?</span></div>' +
          "Gambar yang tepat untuk melengkapi hubungan tersebut adalah …",
        opts: pilihanGambar(r, D, r.shuffle(kand), kunciDua, gDua),
        exp: "Dari gambar pertama ke gambar kedua, " + ops.map(function (o) { return o.ket; }).join(" dan ") + ". Perubahan yang sama diterapkan pada gambar ketiga."
      };
    });
  });

  /* ================= PENALARAN MATRIKS ================= */

  function gSel(st) {
    var P = st.c === 1 ? [[50, 50, 25]] : st.c === 2 ? [[30, 50, 16], [70, 50, 16]] : [[50, 29, 14.5], [28, 68, 14.5], [72, 68, 14.5]];
    return svg(P.map(function (p) { return bentuk(st.s, p[0], p[1], p[2], st.f, { sw: 3.5 }); }).join(""),
      st.c + " " + NAMA_BENTUK[st.s] + " " + NAMA_ISI[st.f]);
  }
  var ATURAN = {
    baris: { nilai: function (v, b, k) { return v[b]; }, ket: "sama dalam satu baris" },
    kolom: { nilai: function (v, b, k) { return v[k]; }, ket: "sama dalam satu kolom" },
    latinA: { nilai: function (v, b, k) { return v[(b + k) % 3]; }, ket: "tidak berulang pada baris maupun kolom yang sama" },
    latinB: { nilai: function (v, b, k) { return v[(b - k + 3) % 3]; }, ket: "tidak berulang pada baris maupun kolom yang sama" }
  };

  reg("fig-matriks", "matriks-gambar", "Penalaran matriks 3 × 3", 3, function (r) {
    return ulang(function () {
      var jenis = Object.keys(ATURAN);
      var at = { s: r.pick(jenis), f: r.pick(jenis), c: r.pick(jenis) };
      if (at.s === at.f && at.f === at.c) return null;
      if ([at.s, at.f, at.c].every(function (x) { return x === "baris" || x === "kolom"; }) && r.bool(0.7)) return null;
      var v = { s: r.sample([0, 3, 4, 5, "p"], 3), f: r.shuffle([0, 1, 2]), c: r.shuffle([1, 2, 3]) };
      function sel(b, k) { return { s: ATURAN[at.s].nilai(v.s, b, k), f: ATURAN[at.f].nilai(v.f, b, k), c: ATURAN[at.c].nilai(v.c, b, k) }; }
      var isi = "", b, k;
      for (b = 0; b < 3; b++) for (k = 0; k < 3; k++) isi += (b === 2 && k === 2) ? '<span class="fig-tanya" aria-label="gambar yang dicari">?</span>' : gSel(sel(b, k));
      var j = sel(2, 2), kand = [];
      v.s.forEach(function (x) { if (x !== j.s) kand.push({ s: x, f: j.f, c: j.c }); });
      v.f.forEach(function (x) { if (x !== j.f) kand.push({ s: j.s, f: x, c: j.c }); });
      v.c.forEach(function (x) { if (x !== j.c) kand.push({ s: j.s, f: j.f, c: x }); });
      return {
        q: '<div class="fig-matriks">' + isi + "</div>Gambar yang tepat untuk mengisi kotak bertanda tanya adalah …",
        opts: pilihanGambar(r, j, r.shuffle(kand), function (x) { return x.s + "|" + x.f + "|" + x.c; }, gSel),
        exp: "Amati tiap ciri secara terpisah. Bentuk: " + ATURAN[at.s].ket + ". Isi: " + ATURAN[at.f].ket + ". Jumlah: " + ATURAN[at.c].ket + ". Jadi kotak terakhir berisi " + j.c + " " + NAMA_BENTUK[j.s] + " " + NAMA_ISI[j.f] + "."
      };
    });
  });

  /* ================= KETIDAKSAMAAN ================= */

  var GARIS = 'fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
  var GLIF = [
    '<path d="M34 18 V82 H70 M34 18 H52" ' + GARIS + "/>",
    '<path d="M38 14 V86" ' + GARIS + '/><polygon points="38,14 74,28 38,42" fill="currentColor"/><circle cx="62" cy="76" r="6" fill="currentColor"/>',
    /* bentuk tangga + titik: bayangan cerminnya jelas berbeda dari putaran mana pun */
    '<path d="M22 32 H50 V70 H78" ' + GARIS + '/><circle cx="72" cy="37" r="6.5" fill="currentColor"/>'
  ];
  function gGlif(g, rot, cermin) {
    return svg('<g transform="rotate(' + rot + " 50 50)" + (cermin ? " translate(100 0) scale(-1 1)" : "") + '">' + GLIF[g] + "</g>", "bentuk yang diputar");
  }
  function hasilBeda(r, gambar, idxBeda, exp) {
    var urut = r.shuffle(gambar.map(function (_, i) { return i; }));
    return {
      q: "Empat dari lima gambar berikut memiliki pola yang sama. Gambar yang <b>tidak</b> sekelompok adalah …",
      opts: urut.map(function (i) { return { t: gambar[i], s: i === idxBeda ? 5 : 0 }; }),
      exp: exp
    };
  }

  reg("fig-beda", "beda-cermin", "Ketidaksamaan: putaran dan cermin", 2, function (r) {
    var g = r.int(0, GLIF.length - 1), rots = r.sample([0, 45, 90, 135, 180, 225, 270, 315], 4);
    var gambar = rots.map(function (x) { return gGlif(g, x, false); });
    gambar.push(gGlif(g, r.pick([0, 45, 90, 135, 180, 225, 270, 315]), true));
    return hasilBeda(r, gambar, 4, "Empat gambar adalah bentuk yang sama yang hanya diputar. Satu gambar merupakan bayangan cerminnya, sehingga tidak dapat diperoleh dengan memutar bentuk tersebut.");
  });

  function gTitik(k, n, rot) {
    var s = bentuk(k, 50, 50, 43, 0, { rot: rot }), i, rad = n <= 1 ? 0 : n <= 5 ? 13 : 15, pusat = n >= 6 ? 1 : 0, luar = n - pusat;
    if (pusat) s += '<circle cx="50" cy="50" r="4" fill="currentColor"/>';
    for (i = 0; i < luar; i++) {
      var a = (-90 + i * 360 / luar) * Math.PI / 180;
      s += '<circle cx="' + f2(50 + rad * Math.cos(a)) + '" cy="' + f2(50 + rad * Math.sin(a)) + '" r="4" fill="currentColor"/>';
    }
    return svg(s, NAMA_BENTUK[k] + " dengan " + n + " titik");
  }

  reg("fig-beda", "beda-titik", "Ketidaksamaan: sisi dan titik", 1.5, function (r) {
    var F = r.shuffle([{ k: 3, rot: 0 }, { k: 4, rot: 0 }, { k: 5, rot: 0 }, { k: 6, rot: 0 }, r.pick([{ k: 3, rot: 180 }, { k: 4, rot: 45 }, { k: 5, rot: 180 }])]);
    var delta = r.pick([0, 0, -1, 1]), beda = r.int(0, 4), geser = r.bool() ? 1 : -1;
    if (F[beda].k + delta + geser < 1) geser = 1;
    var gambar = F.map(function (f, i) { return gTitik(f.k, f.k + delta + (i === beda ? geser : 0), f.rot); });
    var aturan = delta === 0 ? "sama dengan jumlah sisi bangunnya" : delta > 0 ? "satu lebih banyak daripada jumlah sisi bangunnya" : "satu lebih sedikit daripada jumlah sisi bangunnya";
    return hasilBeda(r, gambar, beda, "Pada empat gambar, jumlah titik " + aturan + ". Gambar yang berbeda adalah " + NAMA_BENTUK[F[beda].k] + " (" + F[beda].k + " sisi) dengan " + (F[beda].k + delta + geser) + " titik.");
  });

  reg("fig-beda", "beda-dalam", "Ketidaksamaan: bentuk dalam dan luar", 1.5, function (r) {
    var luar = r.shuffle([0, 3, 4, 5, 6]), isi = r.shuffle([1, 1, 1, 0, 0]), beda = r.int(0, 4);
    var lain = r.pick([0, 3, 4, 5, 6].filter(function (v) { return v !== luar[beda]; }));
    var gambar = luar.map(function (o, i) { return gDua({ o: o, of: 0, i: i === beda ? lain : o, ifl: isi[i], sz: 1 }); });
    return hasilBeda(r, gambar, beda, "Pada empat gambar, bentuk di dalam sama dengan bentuk luarnya (warna isi tidak menentukan). Pada gambar yang berbeda, " + NAMA_BENTUK[luar[beda]] + " berisi " + NAMA_BENTUK[lain] + ".");
  });

  function gKisi(bits) {
    var s = "";
    for (var i = 0; i < 9; i++) {
      s += '<rect x="' + (11 + (i % 3) * 26) + '" y="' + (11 + Math.floor(i / 3) * 26) + '" width="26" height="26" ' + gaya(bits[i] ? 1 : 0, 2.5) + "/>";
    }
    return svg(s, "kisi 3 kali 3");
  }

  reg("fig-beda", "beda-simetri", "Ketidaksamaan: simetri", 1.5, function (r) {
    return ulang(function () {
      var c = r.pick([3, 4, 5]), sim = [], tak = [];
      for (var m = 0; m < 512; m++) {
        var bits = [], jum = 0, i;
        for (i = 0; i < 9; i++) { bits.push((m >> i) & 1); jum += (m >> i) & 1; }
        if (jum !== c) continue;
        var lr = bits[0] === bits[2] && bits[3] === bits[5] && bits[6] === bits[8];
        var tb = bits[0] === bits[6] && bits[1] === bits[7] && bits[2] === bits[8];
        var tengahSaja = !bits[0] && !bits[3] && !bits[6];
        if (lr && !tengahSaja) sim.push(bits); else if (!lr && !tb) tak.push(bits);
      }
      if (sim.length < 4 || !tak.length) return null;
      var gambar = r.sample(sim, 4).map(gKisi);
      gambar.push(gKisi(r.pick(tak)));
      return hasilBeda(r, gambar, 4, "Empat gambar simetris terhadap garis tegak di tengah: kolom kiri dan kolom kanan selalu sama. Gambar yang berbeda tidak memiliki simetri itu, walaupun jumlah kotak hitamnya sama (" + c + ").");
    });
  });

  /* alat bantu yang dipakai ulang oleh js/gen-figural-2.js */
  CPNS.alat = CPNS.alat || {};
  CPNS.alat.figural = { ulang: ulang, svg: svg, bentuk: bentuk, gaya: gaya, mod: mod, arah: arah, baris: baris, pilihanGambar: pilihanGambar,
    gPanah: gPanah, gHitung: gHitung, gKisi: gKisi, gGlif: gGlif, GLIF: GLIF, NAMA_BENTUK: NAMA_BENTUK, NAMA_ISI: NAMA_ISI, BG: BG };
})(typeof window !== "undefined" ? window : globalThis);
