/* SipalingASN — mesin paket soal
   Menyusun paket dari bank soal + pembuat otomatis berdasarkan kode paket (seed),
   menghitung skor, dan merangkum waktu pengerjaan. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U;

  var ABJAD = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  /* porsi soal dari pembuat otomatis bila sebuah topik punya bank DAN pembuat otomatis */
  var PORSI_GEN = { nasionalisme: 0.2, pilar: 0.3, bahasa: 0.3 };

  var E = (CPNS.engine = {});

  E.MODE = {
    simulasi: { nama: "Simulasi SKD", ket: "110 soal · 100 menit" },
    sprint: { nama: "Sprint", ket: "22 soal · 20 menit", jatah: { TWK: 6, TIU: 7, TKP: 9 } },
    latihan: { nama: "Latihan materi", ket: "pilih materi dan jumlah soal" }
  };

  E.kodeAcak = function () {
    var s = "";
    for (var i = 0; i < 6; i++) s += ABJAD.charAt(Math.floor(Math.random() * ABJAD.length));
    return s;
  };
  E.rapikanKode = function (s) {
    return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  };

  function porsiGen(sub, topic, adaBank, adaGen) {
    if (!adaGen) return 0;
    if (!adaBank) return 1;
    if (PORSI_GEN[topic] != null) return PORSI_GEN[topic];
    return sub === "TIU" ? 0.85 : 0.5;
  }

  function teksAman(s) { return U.esc(s).replace(/\n/g, "<br>"); }

  function dariBank(raw, rng) {
    var opts = raw.opts.map(function (t, i) {
      return { t: raw.teks ? teksAman(t) : t, s: raw.sub === "TKP" ? raw.w[i] : (i === raw.ans ? 5 : 0) };
    });
    return {
      id: raw.id, sub: raw.sub, topic: raw.topic, asal: "bank",
      q: raw.teks ? teksAman(raw.q) : raw.q,
      opts: raw.fixed ? opts : rng.shuffle(opts),
      exp: raw.teks ? teksAman(raw.exp) : raw.exp
    };
  }

  function kunciSoal(s) {
    var b = s.opts.filter(function (o) { return o.s === 5; })[0];
    return s.q + "|" + (b ? b.t : "");
  }

  /* ambil m soal untuk satu topik */
  function ambil(sub, topic, m, rng, dipakai) {
    var bank = CPNS.bank.untuk(sub, topic), gens = CPNS.gen.untuk(sub, topic), out = [];
    var porsi = porsiGen(sub, topic, bank.length > 0, gens.length > 0);
    var nGen = 0, i;
    for (i = 0; i < m; i++) if (rng.bool(porsi)) nGen++;
    var nBank = m - nGen;
    if (nBank > bank.length) { nGen += gens.length ? nBank - bank.length : 0; nBank = bank.length; }
    rng.sample(bank, nBank).forEach(function (raw, j) { out.push(dariBank(raw, rng.fork("b" + j))); });
    /* jenis soal yang sudah muncul di topik ini diperkecil peluangnya, supaya satu paket memuat lebih banyak ragam */
    var kali = {};
    function timbang(x) { return { g: x, bobot: x.bobot / (1 + 4 * (kali[x.key] || 0)) }; }
    for (i = 0; i < nGen; i++) {
      for (var coba = 0; coba < 12; coba++) {
        var g = rng.fork("p" + i + "/" + coba).weighted(gens.map(timbang)).g, s;
        try { s = g.make(rng.fork("g" + i + "/" + coba)); } catch (e) { s = null; }
        if (!s) continue;
        var k = kunciSoal(s);
        if (dipakai[k]) continue;
        dipakai[k] = 1;
        kali[g.key] = (kali[g.key] || 0) + 1;
        out.push({ id: "gen:" + g.key + ":" + i, sub: sub, topic: topic, asal: g.key, q: s.q, opts: s.opts, exp: s.exp });
        break;
      }
    }
    return out;
  }

  /* jatah soal per topik untuk sebuah konfigurasi: { TWK: {topik: n}, ... } */
  function rencana(cfg, rng) {
    var out = { TWK: {}, TIU: {}, TKP: {} };
    if (cfg.mode === "simulasi") {
      CPNS.URUTAN.forEach(function (sub) {
        CPNS.SUB[sub].topik.forEach(function (t) { out[sub][t.key] = t.n; });
      });
    } else if (cfg.mode === "sprint") {
      CPNS.URUTAN.forEach(function (sub) {
        var kantong = [];
        CPNS.SUB[sub].topik.forEach(function (t) { for (var i = 0; i < t.n; i++) kantong.push(t.key); });
        rng.fork("sebar" + sub).sample(kantong, E.MODE.sprint.jatah[sub]).forEach(function (k) { out[sub][k] = (out[sub][k] || 0) + 1; });
      });
    } else {
      var pilih = rng.shuffle(cfg.pilihan), dasar = Math.floor(cfg.n / pilih.length), sisa = cfg.n - dasar * pilih.length;
      pilih.forEach(function (p, i) {
        var n = dasar + (i < sisa ? 1 : 0);
        if (n) out[p.sub][p.key] = n;
      });
    }
    return out;
  }

  /* cfg: { mode, kode, kisi, pilihan:[{sub,key}], n, langsung, berwaktu } */
  E.susun = function (cfg) {
    var benih = [cfg.kode, cfg.mode, cfg.kisi].join(":");
    if (cfg.mode === "latihan") benih += ":" + cfg.pilihan.map(function (p) { return p.key; }).sort().join(",") + ":" + cfg.n;
    var rng = CPNS.RNG(benih), plan = rencana(cfg, rng), soal = [], dipakai = {}, target = 0;
    CPNS.URUTAN.forEach(function (sub) {
      var bagian = [];
      Object.keys(plan[sub]).forEach(function (topic) {
        bagian = bagian.concat(ambil(sub, topic, plan[sub][topic], rng.fork(sub + "/" + topic), dipakai));
      });
      bagian = rng.fork("urut" + sub).shuffle(bagian);
      target += bagian.length * CPNS.SUB[sub].target;
      soal = soal.concat(bagian);
    });
    var durasi = cfg.mode === "simulasi" ? 6000 : cfg.mode === "sprint" ? 1200 : Math.ceil(target / 30) * 30;
    return {
      kode: cfg.kode, mode: cfg.mode, kisi: cfg.kisi, nama: E.MODE[cfg.mode].nama,
      pilihan: cfg.pilihan || null, langsung: !!cfg.langsung,
      berwaktu: cfg.mode !== "latihan" || cfg.berwaktu !== false,
      durasi: durasi, target: target, soal: soal
    };
  };

  /* paket baru: coba beberapa kode dan pilih yang paling sedikit mengulang soal bank yang sudah pernah muncul */
  E.susunSegar = function (cfg) {
    var pernah = CPNS.store ? CPNS.store.pernah() : { n: 0, id: {} }, terbaik = null, skorTerbaik = Infinity;
    for (var i = 0; i < 8; i++) {
      var c = {}; for (var k in cfg) c[k] = cfg[k];
      c.kode = E.kodeAcak();
      var p = E.susun(c), skor = 0;
      p.soal.forEach(function (s) {
        if (s.asal !== "bank" || !pernah.id[s.id]) return;
        skor += 1 + 1 / (1 + pernah.n - pernah.id[s.id]);   /* yang baru saja muncul dihindari lebih kuat */
      });
      if (skor < skorTerbaik) { terbaik = p; skorTerbaik = skor; }
      if (skor === 0) break;
    }
    return terbaik;
  };

  /* ---------- penilaian ---------- */

  E.nilai = function (paket, jawab, lama) {
    var sub = {}, topik = {}, total = 0, maks = 0;
    CPNS.URUTAN.forEach(function (k) { sub[k] = { skor: 0, maks: 0, n: 0, benar: 0, dijawab: 0, waktu: 0 }; });
    paket.soal.forEach(function (s, i) {
      var a = jawab[i], poin = a == null ? 0 : s.opts[a].s, t = Math.round((lama[i] || 0) / 1000);
      var x = sub[s.sub], kt = s.sub + "/" + s.topic;
      var y = topik[kt] || (topik[kt] = { n: 0, poin: 0, maks: 0, benar: 0, waktu: 0 });
      x.n++; x.maks += 5; x.skor += poin; x.waktu += t; if (a != null) x.dijawab++; if (poin === 5) x.benar++;
      y.n++; y.maks += 5; y.poin += poin; y.waktu += t; if (poin === 5) y.benar++;
      total += poin; maks += 5;
    });
    var penuh = paket.mode === "simulasi", lulus = null, kurang = [];
    if (penuh) {
      lulus = true;
      CPNS.URUTAN.forEach(function (k) {
        if (sub[k].skor < CPNS.SUB[k].ambang) { lulus = false; kurang.push(k); }
      });
    }
    return { sub: sub, topik: topik, total: total, maks: maks, penuh: penuh, lulus: lulus, kurang: kurang };
  };

  /* skor yang setara pada skala penuh (untuk paket yang bukan simulasi) */
  E.setara = function (k, x) {
    return x.maks ? Math.round(x.skor / x.maks * CPNS.SUB[k].maks) : 0;
  };

  /* rekap riwayat untuk beranda: ketepatan dan laju per topik dari beberapa percobaan terakhir */
  E.rekap = function (riwayat, batas) {
    var topik = {}, sub = {};
    riwayat.slice(0, batas || 12).forEach(function (h) {
      Object.keys(h.topik || {}).forEach(function (kt) {
        var a = h.topik[kt], b = topik[kt] || (topik[kt] = { n: 0, poin: 0, maks: 0, waktu: 0 });
        b.n += a.n; b.poin += a.poin; b.maks += a.maks; b.waktu += a.waktu;
      });
      CPNS.URUTAN.forEach(function (k) {
        var a = h.sub[k]; if (!a || !a.n) return;
        var b = sub[k] || (sub[k] = { n: 0, skor: 0, maks: 0, waktu: 0 });
        b.n += a.n; b.skor += a.skor; b.maks += a.maks; b.waktu += a.waktu;
      });
    });
    var lemah = Object.keys(topik).filter(function (kt) {
      var p = kt.split("/");
      return topik[kt].n >= 3 && CPNS.adaTopik(p[0], p[1]);   /* materi yang sudah dihapus dari kisi-kisi tidak disarankan */
    }).map(function (kt) {
      var p = kt.split("/"), t = topik[kt];
      return { sub: p[0], key: p[1], persen: t.poin / t.maks, detik: t.waktu / t.n, n: t.n };
    }).sort(function (a, b) { return a.persen - b.persen; });
    return { topik: topik, sub: sub, lemah: lemah };
  };

  /* ringkasan isi bank untuk halaman Bank Soal */
  E.isiBank = function () {
    return CPNS.URUTAN.map(function (sub) {
      return {
        sub: sub,
        topik: CPNS.SUB[sub].topik.map(function (t) {
          return { key: t.key, nama: t.nama, n: t.n, bank: CPNS.bank.untuk(sub, t.key).length, gen: CPNS.gen.untuk(sub, t.key) };
        })
      };
    });
  };
})(typeof window !== "undefined" ? window : globalThis);
