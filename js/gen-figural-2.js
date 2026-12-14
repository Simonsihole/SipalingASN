/* SipalingASN — pembuat soal TIU figural, bagian 2
   Serial pada kisi dan bentuk berputar, analogi putar/cermin, serta penalaran matriks
   dengan aturan menumpuk, menggeser, dan menjumlah. Aturan yang punya tafsiran ganda ditolak. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U, G = CPNS.alat.figural;
  var ulang = G.ulang, svg = G.svg, gaya = G.gaya, mod = G.mod, arah = G.arah, baris = G.baris, pilihanGambar = G.pilihanGambar;
  var gPanah = G.gPanah, gHitung = G.gHitung, gKisi = G.gKisi, gGlif = G.gGlif, NAMA_BENTUK = G.NAMA_BENTUK, NAMA_ISI = G.NAMA_ISI, BG = G.BG;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TIU", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  var TANYA = '<span class="fig-tanya" aria-label="gambar yang dicari">?</span>';
  function matriks(sel) {
    var isi = "";
    for (var b = 0; b < 3; b++) for (var k = 0; k < 3; k++) isi += (b === 2 && k === 2) ? TANYA : sel(b, k);
    return '<div class="fig-matriks">' + isi + "</div>Gambar yang tepat untuk mengisi kotak bertanda tanya adalah …";
  }
  function analogi(a, b, c) {
    return '<div class="fig-baris">' + a + '<span class="fig-op">:</span>' + b + '<span class="fig-op">=</span>' + c + '<span class="fig-op">:</span><span class="fig-tanya">?</span></div>' +
      "Gambar yang tepat untuk melengkapi hubungan tersebut adalah …";
  }

  /* ================= SERIAL ================= */

  var CINCIN = [0, 1, 2, 5, 8, 7, 6, 3]; /* petak tepi kisi 3 × 3, searah jarum jam */
  function gKisiTitik(st) {
    var hitam = CINCIN[mod(st.a, 8)], titik = mod(st.d, 9), s = "";
    for (var i = 0; i < 9; i++) s += '<rect x="' + (11 + (i % 3) * 26) + '" y="' + (11 + Math.floor(i / 3) * 26) + '" width="26" height="26" ' + gaya(i === hitam ? 1 : 0, 2.5) + "/>";
    s += '<circle cx="' + (24 + (titik % 3) * 26) + '" cy="' + (24 + Math.floor(titik / 3) * 26) + '" r="6" fill="' + (titik === hitam ? BG : "currentColor") + '"/>';
    return svg(s, "kisi dengan satu petak hitam dan satu titik");
  }
  reg("fig-serial", "serial-kisi", "Serial: petak dan titik pada kisi", 2, function (r) {
    var sa = r.pick([1, 2, 3, -1, -2, -3]), sd = r.pick([1, 2, -1, -2]), a0 = r.int(0, 7), d0 = r.int(0, 8);
    function st(t) { return { a: mod(a0 + sa * t, 8), d: mod(d0 + sd * t, 9) }; }
    var j = st(4);
    function kunci(s) { return mod(s.a, 8) + "|" + mod(s.d, 9); }
    var kand = [{ a: j.a + 1, d: j.d }, { a: j.a - 1, d: j.d }, { a: j.a, d: j.d + 1 }, { a: j.a, d: j.d - 1 }, { a: j.a + sa, d: j.d }, { a: j.a, d: j.d + sd }, st(3), { a: j.a, d: j.d + 3 }];
    return {
      q: baris([0, 1, 2, 3].map(function (t) { return gKisiTitik(st(t)); })) + "Gambar yang tepat untuk melanjutkan pola tersebut adalah …",
      opts: pilihanGambar(r, j, r.shuffle(kand), kunci, gKisiTitik),
      exp: "Petak hitam berpindah " + Math.abs(sa) + " petak " + arah(sa) + " di sepanjang tepi kisi. Titik berpindah " + Math.abs(sd) + " petak " + (sd > 0 ? "maju" : "mundur") +
        " menurut urutan membaca (kiri ke kanan, lalu turun ke baris berikutnya, dan kembali ke awal setelah petak terakhir). Terapkan kedua perpindahan itu pada gambar keempat."
    };
  });

  function gG(st) { return gGlif(st.g, mod(st.r, 8) * 45, !!st.m); }
  function kunciG(s) { return s.g + "|" + mod(s.r, 8) + "|" + (s.m ? 1 : 0); }
  reg("fig-serial", "serial-glif", "Serial: bentuk berputar", 2, function (r) {
    var g = r.int(0, G.GLIF.length - 1), s = r.pick([1, 2, 3, -1, -2, -3]), r0 = r.int(0, 7), balik = r.bool(0.35), m0 = r.bool();
    function st(t) { return { g: g, r: mod(r0 + s * t, 8), m: balik ? (t % 2 === 0) === m0 : m0 }; }
    var j = st(4);
    var kand = [{ g: g, r: j.r + 1, m: j.m }, { g: g, r: j.r - 1, m: j.m }, { g: g, r: j.r, m: !j.m }, { g: g, r: j.r + s, m: j.m }, { g: g, r: j.r + 4, m: j.m }, { g: g, r: j.r + 1, m: !j.m }, { g: g, r: j.r - s, m: !j.m }, { g: g, r: j.r + 2, m: j.m }];
    return {
      q: baris([0, 1, 2, 3].map(function (t) { return gG(st(t)); })) + "Gambar yang tepat untuk melanjutkan pola tersebut adalah …",
      opts: pilihanGambar(r, j, r.shuffle(kand), kunciG, gG),
      exp: "Bentuk berputar " + Math.abs(s) * 45 + "° " + arah(s) + " pada setiap langkah" + (balik ? " sambil dicerminkan bergantian, sehingga gambar kelima sejenis dengan gambar pertama dan ketiga" : "") +
        ". Pilihan yang merupakan bayangan cermin " + (balik ? "pada giliran yang salah " : "") + "tidak dapat diperoleh hanya dengan memutar."
    };
  });

  /* ================= ANALOGI GAMBAR ================= */

  var OPS_G = [
    { ket: "gambar diputar 90° searah jarum jam", f: function (s) { return { g: s.g, r: s.r + 2, m: s.m }; } },
    { ket: "gambar diputar 90° berlawanan arah jarum jam", f: function (s) { return { g: s.g, r: s.r - 2, m: s.m }; } },
    { ket: "gambar diputar 180°", f: function (s) { return { g: s.g, r: s.r + 4, m: s.m }; } },
    { ket: "gambar diputar 45° searah jarum jam", f: function (s) { return { g: s.g, r: s.r + 1, m: s.m }; } },
    { ket: "gambar dicerminkan terhadap garis tegak (kiri dan kanan bertukar)", f: function (s) { return { g: s.g, r: -s.r, m: !s.m }; } },
    { ket: "gambar dicerminkan terhadap garis mendatar (atas dan bawah bertukar)", f: function (s) { return { g: s.g, r: 4 - s.r, m: !s.m }; } }
  ];
  reg("fig-analogi", "analogi-putar", "Analogi: putaran dan pencerminan", 2.5, function (r) {
    var gs = r.sample([0, 1, 2], 2), op = r.pick(OPS_G);
    var A = { g: gs[0], r: r.pick([0, 2, 4, 6, r.int(0, 7)]), m: r.bool() }, C = { g: gs[1], r: r.int(0, 7), m: r.bool() }, D = op.f(C);
    var kand = OPS_G.filter(function (o) { return o !== op; }).map(function (o) { return o.f(C); }).concat([C, { g: D.g, r: D.r, m: !D.m }]);
    return {
      q: analogi(gG(A), gG(op.f(A)), gG(C)),
      opts: pilihanGambar(r, D, r.shuffle(kand), kunciG, gG),
      exp: "Dari gambar pertama ke gambar kedua, " + op.ket + ". Perubahan yang sama diterapkan pada gambar ketiga. Bedakan putaran dari pencerminan: bayangan cermin tidak dapat diperoleh dengan memutar."
    };
  });

  function petak(f) { var o = []; for (var b = 0; b < 3; b++) for (var k = 0; k < 3; k++) o.push(f(b, k)); return o; }
  var OPS_K = [
    { ket: "pola diputar 90° searah jarum jam", f: function (x) { return petak(function (b, k) { return x[(2 - k) * 3 + b]; }); } },
    { ket: "pola diputar 90° berlawanan arah jarum jam", f: function (x) { return petak(function (b, k) { return x[k * 3 + (2 - b)]; }); } },
    { ket: "pola diputar 180°", f: function (x) { return petak(function (b, k) { return x[(2 - b) * 3 + (2 - k)]; }); } },
    { ket: "pola dicerminkan kiri-kanan", f: function (x) { return petak(function (b, k) { return x[b * 3 + (2 - k)]; }); } },
    { ket: "pola dicerminkan atas-bawah", f: function (x) { return petak(function (b, k) { return x[(2 - b) * 3 + k]; }); } },
    { ket: "pola dicerminkan terhadap diagonal dari kiri atas ke kanan bawah", f: function (x) { return petak(function (b, k) { return x[k * 3 + b]; }); } }
  ];
  function lawan(x) { return x.map(function (v) { return v ? 0 : 1; }); }
  function kunciK(x) { return x.join(""); }
  reg("fig-analogi", "analogi-kisi", "Analogi: pola petak", 2.5, function (r) {
    return ulang(function () {
      function acak() { var k = r.pick([3, 4, 5]), bit = [1, 1, 1, 1, 1, 0, 0, 0, 0].map(function (_, i) { return i < k ? 1 : 0; }); return r.shuffle(bit); }
      /* semua hasil ubahan harus berbeda satu sama lain, supaya perubahan A→B hanya punya satu tafsiran */
      function khas(x) { var s = {}; s[kunciK(x)] = 1; return OPS_K.every(function (o) { var k = kunciK(o.f(x)); if (s[k]) return false; s[k] = 1; return true; }); }
      var A = acak(), C = acak(), op = r.pick(OPS_K), balik = r.bool(0.3);
      if (!khas(A) || !khas(C) || kunciK(A) === kunciK(C)) return null;
      function jalankan(x, o) { var y = o.f(x); return balik ? lawan(y) : y; }
      var D = jalankan(C, op);
      var kand = OPS_K.filter(function (o) { return o !== op; }).map(function (o) { return jalankan(C, o); }).concat([balik ? lawan(C) : C, balik ? op.f(C) : lawan(D)]);
      return {
        q: analogi(gKisi(A), gKisi(jalankan(A, op)), gKisi(C)),
        opts: pilihanGambar(r, D, r.shuffle(kand), kunciK, gKisi),
        exp: "Dari gambar pertama ke gambar kedua, " + op.ket + (balik ? ", lalu petak hitam dan putih saling bertukar" : "") + ". Perubahan yang sama diterapkan pada gambar ketiga. Ikuti perpindahan satu petak di sudut untuk memastikan arahnya."
      };
    });
  });

  /* ================= PENALARAN MATRIKS ================= */

  var RUAS = [[18, 18, 82, 18], [82, 18, 82, 82], [18, 82, 82, 82], [18, 18, 18, 82], [18, 18, 82, 82], [82, 18, 18, 82], [18, 50, 82, 50], [50, 18, 50, 82]];
  function gRuas(m) {
    var s = "";
    RUAS.forEach(function (p, i) { if ((m >> i) & 1) s += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p[2] + '" y2="' + p[3] + '" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>'; });
    return svg(s, "susunan garis");
  }
  function bit(m) { var c = 0; while (m) { c += m & 1; m >>= 1; } return c; }
  var TUMPUK = [
    { ket: "semua garis dari kedua gambar digabungkan", f: function (a, b) { return a | b; } },
    { ket: "garis yang ada pada kedua gambar dihapus, sedangkan garis yang hanya ada pada salah satu gambar dipertahankan", f: function (a, b) { return a ^ b; } },
    { ket: "hanya garis yang ada pada kedua gambar yang dipertahankan", f: function (a, b) { return a & b; } }
  ];
  reg("fig-matriks", "matriks-tumpuk", "Matriks: menumpuk garis", 2.5, function (r) {
    return ulang(function () {
      var op = r.pick(TUMPUK), M = [], b, k;
      function acak(lo, hi) { var m = 0; r.sample([0, 1, 2, 3, 4, 5, 6, 7], r.int(lo, hi)).forEach(function (i) { m |= 1 << i; }); return m; }
      for (b = 0; b < 3; b++) {
        var x = acak(2, 4), y = acak(2, 4), z = op.f(x, y);
        if (x === y || !z || z === x || z === y || bit(z) > 6) return null;
        M.push([x, y, z]);
      }
      var j = M[2][2];
      /* tolak bila ada aturan lain (menurut baris atau kolom) yang cocok dengan bagian yang terlihat tetapi memberi jawaban berbeda */
      var rancu = TUMPUK.some(function (o) {
        var brs = o !== op && o.f(M[0][0], M[0][1]) === M[0][2] && o.f(M[1][0], M[1][1]) === M[1][2] && o.f(M[2][0], M[2][1]) !== j;
        var kol = o.f(M[0][0], M[1][0]) === M[2][0] && o.f(M[0][1], M[1][1]) === M[2][1] && o.f(M[0][2], M[1][2]) !== j;
        return brs || kol;
      });
      if (rancu) return null;
      var semua = {}; M.forEach(function (row) { row.forEach(function (v) { semua[v] = (semua[v] || 0) + 1; }); });
      if (Object.keys(semua).length < 8) return null;
      var kand = [M[2][0], M[2][1]];
      TUMPUK.forEach(function (o) { if (o !== op) kand.push(o.f(M[2][0], M[2][1])); });
      r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).forEach(function (i) { kand.push(j ^ (1 << i)); });
      kand = kand.filter(function (v) { return v > 0; });
      return {
        q: matriks(function (bb, kk) { return gRuas(M[bb][kk]); }),
        opts: pilihanGambar(r, j, kand.slice(0, 2).concat(r.shuffle(kand.slice(2))), String, gRuas),
        exp: "Pada setiap baris, gambar ketiga diperoleh dengan menumpuk gambar pertama dan kedua: " + op.ket + ". Periksa aturan itu pada dua baris pertama, lalu terapkan pada baris ketiga."
      };
    });
  });

  reg("fig-matriks", "matriks-geser", "Matriks: arah dan posisi", 2.5, function (r) {
    return ulang(function () {
      var L = [0, 1, 2, -1, -2], sa = r.pick(L), ta = r.pick(L), sd = r.pick(L), td = r.pick(L), a0 = r.int(0, 7), d0 = r.int(0, 7);
      if ((!sa && !ta) || (!sd && !td) || (!sa && !sd) || (!ta && !td)) return null;
      function sel(b, k) { return { a: mod(a0 + sa * k + ta * b, 8), d: mod(d0 + sd * k + td * b, 8) }; }
      var j = sel(2, 2);
      function kunci(s) { return mod(s.a, 8) + "|" + mod(s.d, 8); }
      var kand = [{ a: j.a + 1, d: j.d }, { a: j.a - 1, d: j.d }, { a: j.a, d: j.d + 1 }, { a: j.a, d: j.d - 1 }, sel(2, 1), sel(1, 2), { a: j.a + 4, d: j.d }, { a: j.a + 1, d: j.d + 1 }];
      function ket(apa, s, t, satuan) {
        var o = [];
        if (s) o.push(Math.abs(s) * satuan[0] + satuan[1] + " " + arah(s) + " setiap bergeser satu kolom ke kanan");
        if (t) o.push(Math.abs(t) * satuan[0] + satuan[1] + " " + arah(t) + " setiap turun satu baris");
        return apa + " " + o.join(" dan ");
      }
      return {
        q: matriks(function (b, k) { return gPanah(sel(b, k)); }),
        opts: pilihanGambar(r, j, r.shuffle(kand), kunci, gPanah),
        exp: "Amati anak panah dan titik secara terpisah. " + ket("Anak panah berputar", sa, ta, [45, "°"]) + ". " + ket("Titik berpindah", sd, td, [1, " posisi"]) + " di sepanjang tepi kotak. Kotak terakhir harus cocok baik dilihat dari barisnya maupun dari kolomnya."
      };
    });
  });

  reg("fig-matriks", "matriks-hitung", "Matriks: menjumlah dan mengurang", 2.5, function (r) {
    return ulang(function () {
      var tambah = r.bool(0.6), bentukBaris = r.sample([0, 3, 4, "p"], 3), isiKolom = r.bool() ? r.shuffle([0, 1, 2]) : null, isiTetap = r.int(0, 1), C = [], b;
      for (b = 0; b < 3; b++) {
        var x = r.int(1, 6), y = r.int(1, 5), z = tambah ? x + y : x - y;
        if (z < 1 || z > 9) return null;
        C.push([x, y, z]);
      }
      var j = C[2][2];
      /* dugaan lain yang mungkin dipakai peserta: selisih tetap, atau aturan yang sama menurut kolom */
      function cek(f) {
        var brs = f(C[0][0], C[0][1]) === C[0][2] && f(C[1][0], C[1][1]) === C[1][2] && f(C[2][0], C[2][1]) !== j;
        var kol = f(C[0][0], C[1][0]) === C[2][0] && f(C[0][1], C[1][1]) === C[2][1] && f(C[0][2], C[1][2]) !== j;
        return brs || kol;
      }
      var dugaan = [function (p, q) { return 2 * q - p; }, function (p, q) { return q; }, function (p) { return p; }, function (p, q) { return p + q; }, function (p, q) { return p - q; }, function (p, q) { return q - p; }];
      if (dugaan.some(cek)) return null;
      if (C[0].join() === C[1].join() || C[1].join() === C[2].join()) return null;
      function sel(bb, kk) { return { c: C[bb][kk], s: bentukBaris[bb], f: isiKolom ? isiKolom[kk] : isiTetap }; }
      var jw = sel(2, 2), kand = [];
      [j + 1, j - 1, j + 2, j - 2, C[2][0], C[2][1]].forEach(function (c) { if (c >= 1 && c <= 9) kand.push({ c: c, s: jw.s, f: jw.f }); });
      kand.push({ c: j, s: bentukBaris[r.int(0, 1)], f: jw.f });
      kand.push({ c: j, s: jw.s, f: isiKolom ? isiKolom[r.int(0, 1)] : 1 - jw.f });
      return {
        q: matriks(function (bb, kk) { return gHitung(sel(bb, kk)); }),
        opts: pilihanGambar(r, jw, kand.slice(0, 2).concat(r.shuffle(kand.slice(2))), function (s) { return s.c + "|" + s.s + "|" + s.f; }, gHitung),
        exp: "Pada setiap baris, banyak bentuk di kolom ketiga adalah " + (tambah ? "jumlah" : "selisih") + " banyak bentuk di kolom pertama dan kedua: " + C.map(function (row) { return row[0] + (tambah ? " + " : " − ") + row[1] + " = " + row[2]; }).join("; ") +
          ". Jenis bentuk tetap dalam satu baris" + (isiKolom ? ", sedangkan isinya tetap dalam satu kolom" : "") + ". Jadi kotak terakhir berisi " + j + " " + NAMA_BENTUK[jw.s] + " " + NAMA_ISI[jw.f] + "."
      };
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
