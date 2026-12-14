/* SipalingASN — inti
   Namespace, generator acak ber-seed, utilitas, registri bank soal dan pembuat soal.
   Semua file lain menggantung pada objek global CPNS (tanpa build, tanpa modul). */
(function (root) {
  "use strict";
  var CPNS = (root.CPNS = root.CPNS || {});

  /* ------------------------------------------------------------------
     Struktur SKD (KepmenPANRB: 110 soal, 100 menit)
     target = detik per soal yang dipakai penunjuk laju.
     30×45 + 35×75 + 45×40 = 96 menit, sisa ±4 menit untuk memeriksa.
  ------------------------------------------------------------------ */
  CPNS.SUB = {
    TWK: {
      nama: "Tes Wawasan Kebangsaan", maks: 150, ambang: 65, target: 45,
      topik: [
        { key: "nasionalisme", nama: "Nasionalisme", n: 6 },
        { key: "integritas", nama: "Integritas", n: 6 },
        { key: "belanegara", nama: "Bela Negara", n: 6 },
        { key: "pilar", nama: "Pilar Negara (Empat Konsensus)", n: 6 },
        { key: "bahasa", nama: "Bahasa Indonesia", n: 6 }
      ]
    },
    TIU: {
      nama: "Tes Intelegensia Umum", maks: 175, ambang: 80, target: 75,
      /* n = kisi-kisi 2026 (penalaran induktif & matriks menggantikan analogi verbal &
         ketidaksamaan gambar); n24 = kisi-kisi 2024. Topik ber-n 0 tetap bisa dilatih. */
      topik: [
        { key: "silogisme", nama: "Silogisme", n: 4, n24: 4 },
        { key: "induktif", nama: "Penalaran Induktif", n: 4, n24: 0 },
        { key: "analogi", nama: "Analogi Verbal", n: 0, n24: 4 },
        { key: "analitis", nama: "Analitis", n: 5, n24: 5 },
        { key: "berhitung", nama: "Berhitung", n: 4, n24: 4 },
        { key: "deret", nama: "Deret Angka", n: 4, n24: 4 },
        { key: "pk", nama: "Perbandingan Kuantitatif", n: 4, n24: 4 },
        { key: "cerita", nama: "Soal Cerita", n: 4, n24: 4 },
        { key: "fig-serial", nama: "Figural: Serial", n: 2, n24: 2 },
        { key: "fig-analogi", nama: "Figural: Analogi", n: 2, n24: 2 },
        { key: "fig-matriks", nama: "Figural: Matriks", n: 2, n24: 0 },
        { key: "fig-beda", nama: "Figural: Ketidaksamaan", n: 0, n24: 2 }
      ]
    },
    TKP: {
      nama: "Tes Karakteristik Pribadi", maks: 225, ambang: 166, target: 40,
      topik: [
        { key: "pelayanan", nama: "Pelayanan Publik", n: 8 },
        { key: "jejaring", nama: "Jejaring Kerja", n: 7 },
        { key: "sosbud", nama: "Sosial Budaya", n: 7 },
        { key: "tik", nama: "Adaptasi Teknologi Informasi", n: 8 },
        { key: "profesional", nama: "Profesionalisme", n: 8 },
        { key: "antiradikal", nama: "Anti Radikalisme", n: 7 }
      ]
    }
  };
  CPNS.URUTAN = ["TWK", "TIU", "TKP"];

  /* jumlah soal sebuah topik menurut kisi-kisi yang dipilih ("2026" atau "2024") */
  CPNS.jatah = function (t, kisi) {
    return kisi === "2024" && t.n24 != null ? t.n24 : t.n;
  };

  CPNS.namaTopik = function (sub, key) {
    var t = CPNS.SUB[sub] && CPNS.SUB[sub].topik.filter(function (x) { return x.key === key; })[0];
    return t ? t.nama : key;
  };

  /* ------------------------------------------------------------------
     RNG ber-seed: kode paket yang sama selalu menghasilkan soal yang sama.
  ------------------------------------------------------------------ */
  function xmur3(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return (h ^= h >>> 16) >>> 0;
    };
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function RNG(seed) {
    seed = String(seed);
    var f = mulberry32(xmur3(seed)());
    var r = {
      seed: seed,
      next: f,
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },
      bool: function (p) { return f() < (p == null ? 0.5 : p); },
      pick: function (arr) { return arr[Math.floor(f() * arr.length)]; },
      shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
          var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
      },
      sample: function (arr, n) { return r.shuffle(arr).slice(0, n); },
      /* pilih satu item berdasarkan bobot (fungsi bobot opsional, default item.bobot atau 1) */
      weighted: function (items, wf) {
        var w = items.map(function (it) { var v = wf ? wf(it) : it.bobot; return v == null ? 1 : v; });
        var total = w.reduce(function (a, b) { return a + b; }, 0);
        var x = f() * total;
        for (var i = 0; i < items.length; i++) { x -= w[i]; if (x < 0) return items[i]; }
        return items[items.length - 1];
      },
      fork: function (label) { return RNG(seed + "/" + label); }
    };
    return r;
  }
  CPNS.RNG = RNG;

  /* ------------------------------------------------------------------
     Utilitas
  ------------------------------------------------------------------ */
  var U = (CPNS.U = {});

  U.esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  U.cap = function (s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); };
  U.daftar = function (a) {
    if (a.length <= 1) return a.join("");
    if (a.length === 2) return a[0] + " dan " + a[1];
    return a.slice(0, -1).join(", ") + ", dan " + a[a.length - 1];
  };

  /* angka gaya Indonesia: titik pemisah ribuan, koma desimal */
  U.num = function (x, dec) {
    if (typeof x !== "number") return String(x);
    var neg = x < 0; x = Math.abs(x);
    var s = dec != null ? x.toFixed(dec) : String(Math.round(x * 1e6) / 1e6);
    var p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "−" : "") + p[0] + (p[1] ? "," + p[1] : "");
  };
  U.rp = function (x) { return "Rp" + U.num(x); };
  U.jam = function (menit) {
    menit = ((Math.round(menit) % 1440) + 1440) % 1440;
    var h = Math.floor(menit / 60), m = menit % 60;
    return (h < 10 ? "0" : "") + h + "." + (m < 10 ? "0" : "") + m;
  };
  U.gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; };
  U.lcm = function (a, b) { return Math.abs(a * b) / U.gcd(a, b); };

  /* pecahan */
  function F(n, d) {
    if (d == null) d = 1;
    if (d < 0) { n = -n; d = -d; }
    var g = U.gcd(n, d);
    return { n: n / g, d: d / g };
  }
  F.add = function (a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); };
  F.sub = function (a, b) { return F(a.n * b.d - b.n * a.d, a.d * b.d); };
  F.mul = function (a, b) { return F(a.n * b.n, a.d * b.d); };
  F.div = function (a, b) { return F(a.n * b.d, a.d * b.n); };
  F.val = function (a) { return a.n / a.d; };
  F.eq = function (a, b) { return a.n === b.n && a.d === b.d; };
  /* tampilan pecahan bertumpuk; campuran=true menulis 1 2/3 */
  F.html = function (a, campuran) {
    if (a.d === 1) return U.num(a.n);
    var neg = a.n < 0, n = Math.abs(a.n), whole = "";
    if (campuran && n > a.d) { whole = String(Math.floor(n / a.d)); n = n % a.d; }
    return (neg ? "−" : "") + whole +
      '<span class="fr"><span>' + n + "</span><span>" + a.d + "</span></span>";
  };
  U.F = F;
  U.frac = function (n, d) { return F.html(F(n, d)); };

  /* Susun pilihan teks: 1 benar + 4 salah, diacak. Mengembalikan [{t, s}] */
  U.pilihan = function (rng, benar, salah) {
    var seen = {}; seen[benar] = 1;
    var w = [];
    salah.forEach(function (x) { if (x != null && !seen[x]) { seen[x] = 1; w.push(x); } });
    if (w.length < 4) throw new Error("pilihan kurang dari 5: " + benar);
    var opts = [{ t: benar, s: 5 }].concat(rng.shuffle(w).slice(0, 4).map(function (x) { return { t: x, s: 0 }; }));
    return rng.shuffle(opts);
  };

  function langkahWajar(v) {
    v = Math.abs(v);
    if (v < 30) return 1;
    if (v < 120) return 2;
    if (v < 600) return 5;
    if (v < 3000) return 10;
    return Math.pow(10, String(Math.round(v)).length - 2);
  }

  /* Susun pilihan angka: jawaban + pengecoh (dari kesalahan umum, lalu angka berdekatan),
     diurutkan naik seperti di naskah ujian. Posisi jawaban dibuat merata. */
  U.pilihanAngka = function (rng, ans, o) {
    o = o || {};
    var fmt = o.fmt || U.num;
    var min = o.min == null ? -Infinity : o.min;
    var usedTxt = {}; usedTxt[fmt(ans)] = 1;
    var lows = [], highs = [];
    function ok(v) {
      if (typeof v !== "number" || !isFinite(v) || v < min) return false;
      if (o.bulat && Math.round(v) !== v) return false;
      var t = fmt(v);
      if (usedTxt[t]) return false;
      usedTxt[t] = 1; return true;
    }
    (o.salah || []).forEach(function (v) { if (ok(v)) (v < ans ? lows : highs).push(v); });
    lows = rng.shuffle(lows); highs = rng.shuffle(highs);
    var step = o.langkah || langkahWajar(ans);
    var p = rng.int(0, 4), chosen = [];
    var needLow = p, needHigh = 4 - p;
    while (needLow > 0 && lows.length) { chosen.push(lows.shift()); needLow--; }
    while (needHigh > 0 && highs.length) { chosen.push(highs.shift()); needHigh--; }
    if (o.utamakan) {
      /* habiskan pengecoh yang disediakan sebelum memakai angka berdekatan */
      while (needLow > 0 && highs.length) { chosen.push(highs.shift()); needLow--; }
      while (needHigh > 0 && lows.length) { chosen.push(lows.shift()); needHigh--; }
    }
    var k = 1, v;
    while (needLow > 0 && k < 80) { v = ans - step * k++; if (ok(v)) { chosen.push(v); needLow--; } }
    k = 1;
    while (needLow + needHigh > 0 && k < 80) {
      v = ans + step * k++;
      if (ok(v)) { chosen.push(v); if (needHigh > 0) needHigh--; else needLow--; }
    }
    if (chosen.length < 4) throw new Error("pilihanAngka gagal untuk " + ans);
    return chosen.concat([ans]).sort(function (a, b) { return a - b; })
      .map(function (x) { return { t: fmt(x), s: x === ans ? 5 : 0 }; });
  };

  U.NAMA = ["Andi", "Bayu", "Citra", "Dewi", "Eko", "Fitri", "Gilang", "Hana", "Indra", "Joko",
    "Kirana", "Lestari", "Made", "Nadia", "Oki", "Putri", "Rizky", "Sari", "Tono", "Wulan",
    "Yoga", "Zahra", "Dimas", "Ayu", "Rina", "Fajar", "Galih", "Maya", "Nanda", "Vina"];
  U.HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  U.HURUF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  /* ------------------------------------------------------------------
     Bank soal statis
     Item: { id, sub, topic, q, opts:[5 teks], ans:indeks | w:[5 bobot TKP], exp, fixed? }
  ------------------------------------------------------------------ */
  CPNS.bank = {
    items: [],
    galat: [],
    add: function (list, asal) {
      var self = this;
      (list || []).forEach(function (raw, i) {
        var err = CPNS.bank.periksa(raw);
        if (err) { self.galat.push((raw && raw.id ? raw.id : (asal || "soal") + "#" + (i + 1)) + ": " + err); return; }
        var it = {
          id: String(raw.id), sub: raw.sub, topic: raw.topic,
          q: raw.q, opts: raw.opts.slice(), exp: raw.exp || "",
          fixed: !!raw.fixed, teks: !!raw.teks, asal: asal || "bawaan"
        };
        if (raw.sub === "TKP") it.w = raw.w.slice(); else it.ans = raw.ans;
        self.items.push(it);
      });
    },
    periksa: function (it) {
      if (!it || typeof it !== "object") return "bukan objek";
      if (!it.id) return "id kosong";
      if (!CPNS.SUB[it.sub]) return "sub harus TWK, TIU, atau TKP";
      var topikOk = CPNS.SUB[it.sub].topik.some(function (t) { return t.key === it.topic; });
      if (!topikOk) return "topic '" + it.topic + "' tidak dikenal untuk " + it.sub;
      if (!it.q || typeof it.q !== "string") return "teks soal (q) kosong";
      if (!Array.isArray(it.opts) || it.opts.length !== 5) return "opts harus berisi 5 pilihan";
      if (it.opts.some(function (o) { return typeof o !== "string" || !o.trim(); })) return "ada pilihan yang kosong";
      if (it.sub === "TKP") {
        if (!Array.isArray(it.w) || it.w.length !== 5) return "w harus berisi 5 bobot";
        if (it.w.slice().sort().join("") !== "12345") return "bobot TKP harus memakai angka 1–5 masing-masing sekali";
      } else if (!(it.ans >= 0 && it.ans <= 4) || Math.floor(it.ans) !== it.ans) {
        return "ans harus indeks 0–4";
      }
      return null;
    },
    hapusAsal: function (asal) {
      this.items = this.items.filter(function (x) { return x.asal !== asal; });
    },
    untuk: function (sub, topic) {
      return this.items.filter(function (x) { return x.sub === sub && x.topic === topic; });
    }
  };

  /* ------------------------------------------------------------------
     Pembuat soal otomatis
     def: { key, sub, topic, nama, bobot?, make(rng) -> { q, opts:[{t,s}], exp } }
  ------------------------------------------------------------------ */
  CPNS.gen = {
    list: [],
    reg: function (def) { this.list.push(def); },
    untuk: function (sub, topic) {
      return this.list.filter(function (g) { return g.sub === sub && g.topic === topic; });
    }
  };

  /* tabel fakta yang dibaca pembuat soal (diisi oleh data/tabel-*.js) */
  CPNS.tabel = CPNS.tabel || {};
})(typeof window !== "undefined" ? window : globalThis);
