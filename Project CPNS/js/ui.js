/* SipalingASN — tampilan dan alur ujian
   Halaman: beranda, ujian, hasil, riwayat, bank soal. Tanpa framework:
   setiap halaman menggambar HTML ke #app, dan semua klik ditangani lewat atribut data-aksi. */
(function () {
  "use strict";
  var CPNS = window.CPNS, U = CPNS.U, S = CPNS.store, E = CPNS.engine, esc = U.esc;
  var app = document.getElementById("app"), dlg = document.getElementById("dialog");
  var HURUF = "ABCDE";
  var BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  S.muatKustom();

  /* ---------- utilitas kecil ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function dua(x) { return (x < 10 ? "0" : "") + x; }
  function mmss(dtk) { dtk = Math.max(0, Math.round(dtk)); return Math.floor(dtk / 60) + ":" + dua(dtk % 60); }
  function tgl(ms, pendek) {
    var d = new Date(ms), t = d.getDate() + " " + BULAN[d.getMonth()];
    return pendek ? t : t + " " + d.getFullYear() + ", " + dua(d.getHours()) + "." + dua(d.getMinutes());
  }
  function persen(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function salin(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function hitung(arr, f) { var n = 0; arr.forEach(function (x, i) { if (f(x, i)) n++; }); return n; }

  /* ---------- tema ---------- */
  var TEMA = ["auto", "terang", "gelap"], NAMA_TEMA = { auto: "Otomatis", terang: "Terang", gelap: "Gelap" };
  function pasangTema(t) {
    var el = document.documentElement;
    if (t === "gelap") el.setAttribute("data-theme", "dark");
    else if (t === "terang") el.setAttribute("data-theme", "light");
    else el.removeAttribute("data-theme");
    $("#tombol-tema").innerHTML = '<span class="tema-awal">Tema: </span>' + NAMA_TEMA[t];
  }
  $("#tombol-tema").addEventListener("click", function () {
    var t = TEMA[(TEMA.indexOf(S.atur().tema) + 1) % TEMA.length];
    S.setAtur({ tema: t }); pasangTema(t);
    var r = $('input[name="tema"][value="' + t + '"]'); if (r) r.checked = true;
  });
  pasangTema(S.atur().tema);

  /* ---------- dialog konfirmasi ---------- */
  function tanya(o) {
    return new Promise(function (selesai) {
      if (!dlg.showModal) { selesai(o.tidak === false ? true : window.confirm(o.judul)); return; }
      if (dlg.open) dlg.close("");
      dlg.innerHTML = '<div class="dialog-isi"><h2>' + esc(o.judul) + "</h2>" + (o.isi || "") + '</div><div class="dialog-aksi">' +
        (o.tidak === false ? "" : '<button type="button" class="tb" data-jawab="">' + esc(o.tidak || "Batal") + "</button>") +
        '<button type="button" class="tb ' + (o.bahaya ? "tb-bahaya" : "tb-utama") + '" data-jawab="ya">' + esc(o.ya || "Ya") + "</button></div>";
      dlg.returnValue = "";
      dlg.onclick = function (e) {
        var b = e.target.closest("[data-jawab]");
        if (b) dlg.close(b.getAttribute("data-jawab"));
      };
      /* peristiwa close dari dialog sebelumnya bisa datang terlambat; abaikan selama dialog ini masih terbuka */
      dlg.onclose = function () { if (dlg.open) return; dlg.onclose = null; selesai(dlg.returnValue === "ya"); };
      dlg.showModal();
    });
  }

  /* ---------- perute ---------- */
  var aksi = {};          /* data-aksi="nama" → fungsi(elemen, event) */
  var ubah = {};          /* data-ubah="nama" → fungsi(elemen, event) */
  var kirim = {};         /* data-form="nama" → fungsi(form, event) */

  app.addEventListener("click", function (e) {
    var t = e.target.closest("[data-aksi]");
    if (t && app.contains(t) && aksi[t.getAttribute("data-aksi")]) aksi[t.getAttribute("data-aksi")](t, e);
  });
  app.addEventListener("change", function (e) {
    var t = e.target.closest("[data-ubah]");
    if (t && ubah[t.getAttribute("data-ubah")]) ubah[t.getAttribute("data-ubah")](t, e);
  });
  app.addEventListener("submit", function (e) {
    var f = e.target.closest("[data-form]");
    if (!f) return;
    e.preventDefault();
    if (kirim[f.getAttribute("data-form")]) kirim[f.getAttribute("data-form")](f, e);
  });

  function rute() {
    var p = location.hash.replace(/^#\/?/, "").split("/"), hal = p[0] || "beranda";
    if (dlg.open) dlg.close("");
    if (hal !== "ujian") berhentiDetak(true);
    document.body.classList.toggle("sedang-ujian", hal === "ujian");
    $$(".menu a").forEach(function (a) {
      if (a.getAttribute("data-menu") === (hal === "hasil" ? "riwayat" : hal)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (hal === "ujian") halUjian();
    else if (hal === "hasil") halHasil(p[1]);
    else if (hal === "riwayat") halRiwayat();
    else if (hal === "bank") halBank();
    else halBeranda();
    if (hal !== "ujian") window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", rute);

  /* ==================================================================
     BERANDA
  ================================================================== */
  var pilih = { mode: "simulasi", topik: {}, n: 20, langsung: true, berwaktu: true };

  function daftarPilihan() {
    var out = [];
    CPNS.URUTAN.forEach(function (sub) {
      CPNS.SUB[sub].topik.forEach(function (t) { if (pilih.topik[sub + "/" + t.key]) out.push({ sub: sub, key: t.key }); });
    });
    return out;
  }

  function ringkasSesi(s) {
    var p = s.paket, n = p.soal.length, jawab = hitung(s.jawab, function (a) { return a != null; });
    return p.nama + " · " + jawab + " dari " + n + " terjawab" + (p.berwaktu ? " · sisa waktu " + mmss(p.durasi - s.pakai / 1000) : "");
  }

  function batangSub(k, x, penuh) {
    var info = CPNS.SUB[k], nilai = penuh ? x.skor : E.setara(k, x), cukup = nilai >= info.ambang;
    return '<div class="batang" role="img" aria-label="' + k + " " + nilai + " dari " + info.maks + ", ambang " + info.ambang + '">' +
      '<i class="' + (cukup ? "cukup" : "kurang") + '" style="width:' + persen(x.skor, x.maks) + '%"></i>' +
      '<em style="left:' + (info.ambang / info.maks * 100).toFixed(1) + '%"></em></div>';
  }

  function panelBeranda(riw) {
    var h = "", atur = S.atur();
    if (!riw.length) {
      h += '<div class="panel-judul"><h2>Susunan SKD</h2><span class="redup mono" style="font-size:.8125rem">110 soal · 100 menit</span></div><div class="peta">';
      CPNS.URUTAN.forEach(function (k) {
        var info = CPNS.SUB[k], n = 0, titik = "";
        info.topik.forEach(function (t) { n += CPNS.jatah(t, atur.kisi); });
        for (var i = 0; i < n; i++) titik += '<span class="titik"></span>';
        h += '<div class="peta-sub"><div class="peta-kepala"><span><b>' + k + "</b> " + esc(info.nama) + '</span><span class="redup mono">' + n + " soal</span></div>" +
          '<div class="titik-baris" aria-hidden="true">' + titik + "</div>" +
          '<div class="peta-kepala redup"><span>Ambang ' + info.ambang + " dari " + info.maks + "</span><span>target " + info.target + " dtk/soal</span></div></div>";
      });
      h += "</div>";
      return h;
    }
    var a = riw[0];
    h += '<div class="panel-judul"><h2>Hasil terakhir</h2><a href="#/hasil/' + esc(a.id) + '" style="font-size:.875rem">Rincian</a></div>' +
      '<p class="redup" style="padding:4px 24px 0;font-size:.875rem">' + esc(a.nama) + " · " + tgl(a.waktu) + "</p>" + '<div class="takaran">';
    CPNS.URUTAN.forEach(function (k) {
      var x = a.sub[k]; if (!x || !x.n) return;
      h += '<div class="takaran-baris"><b>' + k + "</b>" + batangSub(k, x, a.penuh) + '<span class="mono">' + x.skor + "/" + x.maks + "</span></div>";
    });
    h += '<p class="redup" style="font-size:.8125rem">Garis tegak menandai ambang batas' + (a.penuh ? "" : " pada skala penuh") + ".</p></div>";
    var lemah = E.rekap(riw, 12).lemah.slice(0, 3);
    if (lemah.length) {
      h += '<div class="panel-judul"><h2>Perlu dilatih</h2><span class="redup" style="font-size:.8125rem">dari ' + Math.min(riw.length, 12) + " percobaan terakhir</span></div>" + '<ul class="lemah" style="margin-top:10px">';
      lemah.forEach(function (l) {
        var lambat = l.detik > CPNS.SUB[l.sub].target;
        h += "<li><span>" + esc(CPNS.namaTopik(l.sub, l.key)) + " <small>" + l.sub + "</small></span>" +
          '<small class="mono">' + Math.round(l.persen * 100) + "% · " + (lambat ? '<span class="lambat">' : "<span>") + Math.round(l.detik) + " dtk</span></small>" +
          '<button type="button" class="tb tb-kecil" data-aksi="latih" data-topik="' + l.sub + "/" + l.key + '">Latih</button></li>';
      });
      h += "</ul>";
    }
    return h;
  }

  function racikHtml() {
    var h = "";
    CPNS.URUTAN.forEach(function (sub) {
      h += '<div class="racik-kelompok"><div class="racik-judul"><span class="label">' + sub + '</span><button type="button" data-aksi="semua-topik" data-sub="' + sub + '">pilih semua</button></div><div class="keping-baris">';
      CPNS.SUB[sub].topik.forEach(function (t) {
        var id = sub + "/" + t.key;
        h += '<label class="keping"><input type="checkbox" data-ubah="topik" value="' + id + '"' + (pilih.topik[id] ? " checked" : "") + "><span>" + esc(t.nama) + "</span></label>";
      });
      h += "</div></div>";
    });
    h += '<div class="racik-opsi"><span class="label">Jumlah soal</span><div class="ruas">' + [10, 20, 30, 40].map(function (n) {
      return '<label><input type="radio" name="n" data-ubah="jumlah" value="' + n + '"' + (pilih.n === n ? " checked" : "") + "><span>" + n + "</span></label>";
    }).join("") + "</div></div>" +
      '<div class="racik-opsi"><label class="centang"><input type="checkbox" data-ubah="langsung"' + (pilih.langsung ? " checked" : "") + "> Tampilkan pembahasan setelah menjawab</label>" +
      '<label class="centang"><input type="checkbox" data-ubah="berwaktu"' + (pilih.berwaktu ? " checked" : "") + "> Pakai batas waktu</label></div>";
    return h;
  }

  function segarkanMulai() {
    var racik = $("#racik"), tombol = $("#tb-mulai"), cat = $("#cat-mulai"), atur = S.atur();
    if (!tombol) return;
    racik.hidden = pilih.mode !== "latihan";
    tombol.disabled = false;
    if (pilih.mode === "simulasi") {
      tombol.textContent = "Mulai simulasi";
      cat.textContent = "Kisi-kisi " + atur.kisi + " · 30 TWK, 35 TIU, 45 TKP · ambang 65 / 80 / 166";
    } else if (pilih.mode === "sprint") {
      tombol.textContent = "Mulai sprint";
      cat.textContent = "Kisi-kisi " + atur.kisi + " · 6 TWK, 7 TIU, 9 TKP";
    } else {
      var pl = daftarPilihan(), dtk = 0;
      tombol.textContent = "Mulai latihan";
      if (!pl.length) { tombol.disabled = true; cat.textContent = "Pilih minimal satu materi."; return; }
      pl.forEach(function (p) { dtk += CPNS.SUB[p.sub].target; });
      cat.textContent = pilih.n + " soal dari " + pl.length + " materi" + (pilih.berwaktu ? " · sekitar " + Math.ceil(dtk / pl.length * pilih.n / 60) + " menit" : " · tanpa batas waktu");
    }
  }

  function halBeranda() {
    var riw = S.riwayat(), ts = S.sesi();
    var MODE = [
      ["simulasi", "Simulasi SKD", "110 soal · 100 menit"],
      ["sprint", "Sprint", "22 soal · 20 menit"],
      ["latihan", "Latihan materi", "pilih sendiri"]
    ];
    var h = '<div class="halaman"><header class="pembuka"><p class="label">Try out SKD CPNS</p><h1>Paket soal baru setiap kali mulai.</h1></header>';
    if (ts && ts.paket) {
      h += '<div class="lanjut"><div class="lanjut-teks"><strong>Ada sesi yang belum selesai</strong><span>' + esc(ringkasSesi(ts)) + "</span></div>" +
        '<button type="button" class="tb tb-utama" data-aksi="lanjut-sesi">Lanjutkan</button><button type="button" class="tb tb-teks" data-aksi="buang-sesi">Buang</button></div>';
    }
    h += '<div class="beranda"><form class="lembar" data-form="mulai" novalidate><div class="mode-daftar" role="radiogroup" aria-label="Jenis latihan">';
    MODE.forEach(function (m) {
      h += '<label class="mode"><input type="radio" name="mode" data-ubah="mode" value="' + m[0] + '"' + (pilih.mode === m[0] ? " checked" : "") + '><span class="bulat"></span>' +
        '<span class="mode-nama">' + m[1] + '</span><span class="mode-ket">' + m[2] + "</span></label>";
    });
    h += '</div><div class="racik" id="racik" hidden>' + racikHtml() + "</div>" +
      '<div class="mulai"><button type="submit" class="tb tb-utama tb-besar" id="tb-mulai">Mulai</button><p class="catatan" id="cat-mulai"></p></div>' +
      '<details class="kode-paket"><summary>Pakai kode paket</summary><div class="kode-isi">' +
      '<input class="masukan masukan-kode" name="kode" maxlength="12" autocomplete="off" spellcheck="false" aria-label="Kode paket" placeholder="K7M2QX"></div></details></form>' +
      '<aside class="lembar" aria-label="Ringkasan">' + panelBeranda(riw) + "</aside></div></div>";
    app.innerHTML = h;
    segarkanMulai();
  }

  ubah.mode = function (t) { pilih.mode = t.value; segarkanMulai(); };
  ubah.topik = function (t) { pilih.topik[t.value] = t.checked; segarkanMulai(); };
  ubah.jumlah = function (t) { pilih.n = Number(t.value); segarkanMulai(); };
  ubah.langsung = function (t) { pilih.langsung = t.checked; };
  ubah.berwaktu = function (t) { pilih.berwaktu = t.checked; segarkanMulai(); };
  aksi["semua-topik"] = function (t) {
    var sub = t.getAttribute("data-sub"), kotak = $$('#racik input[data-ubah="topik"]').filter(function (c) { return c.value.indexOf(sub + "/") === 0; });
    var semua = kotak.every(function (c) { return c.checked; });
    kotak.forEach(function (c) { c.checked = !semua; pilih.topik[c.value] = !semua; });
    segarkanMulai();
  };
  aksi.latih = function (t) {
    pilih.mode = "latihan"; pilih.topik = {}; pilih.topik[t.getAttribute("data-topik")] = true;
    halBeranda();
    var f = $('[data-form="mulai"]'); if (f) f.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  aksi["lanjut-sesi"] = function () { location.hash = "#/ujian"; };
  aksi["buang-sesi"] = function () {
    tanya({ judul: "Buang sesi yang belum selesai?", isi: "<p>Jawaban pada sesi itu tidak akan dinilai dan tidak masuk riwayat.</p>", ya: "Buang", bahaya: true }).then(function (ya) {
      if (ya) { S.hapusSesi(); sesi = null; halBeranda(); }
    });
  };
  kirim.mulai = function (f) {
    var cfg = { mode: pilih.mode, kisi: S.atur().kisi };
    if (pilih.mode === "latihan") {
      cfg.pilihan = daftarPilihan(); cfg.n = pilih.n; cfg.langsung = pilih.langsung; cfg.berwaktu = pilih.berwaktu;
      if (!cfg.pilihan.length) return;
    }
    mulai(cfg, E.rapikanKode(f.elements.kode.value));
  };

  /* susun paket lalu masuk ke layar ujian; kode kosong berarti paket baru */
  function mulai(cfg, kode) {
    function jalan() {
      var paket;
      try {
        if (kode) { var c = salin(cfg); c.kode = kode; paket = E.susun(c); } else paket = E.susunSegar(cfg);
      } catch (e) { paket = null; }
      if (!paket || !paket.soal.length) {
        tanya({ judul: "Paket tidak dapat disusun", isi: "<p>Materi yang dipilih belum memiliki soal. Pilih materi lain atau tambahkan soal di halaman Bank soal.</p>", ya: "Mengerti", tidak: false });
        return;
      }
      var n = paket.soal.length, i;
      sesi = { id: Date.now().toString(36), mulai: Date.now(), paket: paket, jawab: [], ragu: [], lama: [], kunci: [], idx: 0, pakai: 0 };
      for (i = 0; i < n; i++) { sesi.jawab.push(null); sesi.ragu.push(false); sesi.lama.push(0); sesi.kunci.push(false); }
      S.catatPernah(paket.soal.filter(function (s) { return s.asal === "bank"; }).map(function (s) { return s.id; }));
      S.setSesi(sesi);
      if (location.hash === "#/ujian") rute(); else location.hash = "#/ujian";
    }
    if (S.sesi()) {
      tanya({ judul: "Mulai paket baru?", isi: "<p>Masih ada sesi yang belum selesai. Memulai paket baru akan membuang sesi itu.</p>", ya: "Mulai paket baru" }).then(function (ya) { if (ya) jalan(); });
    } else jalan();
  }

  /* ==================================================================
     UJIAN
  ================================================================== */
  var sesi = null, detak = 0, tAkhir = 0, simpanAkhir = 0, el = {}, laju = true;

  function berhentiDetak(simpan) {
    if (detak) { clearInterval(detak); detak = 0; }
    if (simpan && sesi) S.setSesi(sesi);
  }

  function halUjian() {
    if (!sesi) sesi = S.sesi();
    if (!sesi || !sesi.paket || !sesi.paket.soal || !sesi.paket.soal.length) { sesi = null; location.replace("#/"); return; }
    var p = sesi.paket;
    laju = S.atur().laju;
    app.innerHTML = '<div class="ujian-atas"><div class="ujian-nama"><b>' + esc(p.nama) + "</b><span>" + esc(p.kode) + "</span></div>" +
      '<div class="ujian-jam"><span class="jam" id="jam" role="timer" aria-label="' + (p.berwaktu ? "Sisa waktu" : "Waktu berjalan") + '"></span><span class="laju" id="laju" hidden></span></div>' +
      '<div class="ujian-aksi"><button type="button" class="tb tb-nomor" data-aksi="nomor" aria-controls="ljk">Nomor</button><button type="button" class="tb" data-aksi="selesai">Selesai</button></div></div>' +
      '<div class="kemajuan" aria-hidden="true"><i id="kemajuan"></i></div>' +
      '<div class="ujian"><div><section class="lembar" id="naskah" aria-label="Soal"></section>' +
      '<p class="pintasan"><span><kbd>A</kbd>–<kbd>E</kbd> pilih jawaban</span><span><kbd>←</kbd> <kbd>→</kbd> pindah soal</span><span><kbd>R</kbd> ragu-ragu</span><span><kbd>Enter</kbd> soal berikutnya</span></p></div>' +
      '<aside class="lembar ljk" id="ljk" aria-label="Lembar jawaban"></aside></div>';
    el = { jam: $("#jam"), laju: $("#laju"), naskah: $("#naskah"), ljk: $("#ljk"), kemajuan: $("#kemajuan") };
    gambarLjk(); gambarSoal();
    berhentiDetak(false);
    tAkhir = performance.now(); simpanAkhir = tAkhir;
    detak = setInterval(detakan, 250);
  }

  function gambarLjk() {
    var p = sesi.paket, h = '<div class="ljk-kepala"><h2>Lembar jawaban</h2><span class="ljk-hitung" id="ljk-hitung"></span></div>';
    CPNS.URUTAN.forEach(function (sub) {
      var idx = [];
      p.soal.forEach(function (s, i) { if (s.sub === sub) idx.push(i); });
      if (!idx.length) return;
      h += '<div class="ljk-sub"><h3><span>' + sub + "</span><span>" + (idx[0] + 1) + "–" + (idx[idx.length - 1] + 1) + '</span></h3><div class="ljk-kisi">' +
        idx.map(function (i) { return '<button type="button" class="bl" data-aksi="ke" data-i="' + i + '">' + (i + 1) + "</button>"; }).join("") + "</div></div>";
    });
    h += '<div class="ljk-ket"><span><i class="isi"></i>terjawab</span><span><i class="ragu"></i>ragu-ragu</span><span><i></i>kosong</span></div>';
    el.ljk.innerHTML = h;
  }

  function segarkanLjk() {
    var p = sesi.paket, n = p.soal.length, jawab = 0;
    $$(".bl", el.ljk).forEach(function (b) {
      var i = Number(b.getAttribute("data-i")), a = sesi.jawab[i], kls = "bl", ket = "Soal " + (i + 1);
      if (a != null) {
        jawab++; ket += ", terjawab";
        if (p.langsung && sesi.kunci[i] && p.soal[i].sub !== "TKP") kls += p.soal[i].opts[a].s === 5 ? " b" : " s";
        else kls += " isi";
      } else ket += ", kosong";
      if (sesi.ragu[i]) { kls = "bl ragu"; ket += ", ragu-ragu"; }
      if (i === sesi.idx) { kls += " aktif"; b.setAttribute("aria-current", "true"); } else b.removeAttribute("aria-current");
      b.className = kls; b.setAttribute("aria-label", ket);
    });
    $("#ljk-hitung").textContent = jawab + "/" + n + " terjawab";
    el.kemajuan.style.width = (jawab / n * 100) + "%";
  }

  /* kelas dan keterangan sebuah pilihan setelah kunci dibuka (dipakai di mode pembahasan langsung dan halaman hasil) */
  function tandaOp(s, j, a) {
    var o = s.opts[j], kls = "", ket = "";
    if (s.sub === "TKP") {
      ket = o.s + " poin";
      if (o.s === 5) kls = " benar"; else if (a === j && o.s <= 2) kls = " salah";
    } else if (o.s === 5) { kls = " benar"; ket = "Kunci"; }
    else if (a === j) kls = " salah";
    if (a === j) ket += (ket ? " · " : "") + "jawaban Anda";
    return { kls: kls, ket: ket };
  }

  function opsiHtml(s, a, terbuka, bisaKlik) {
    var gambar = s.opts.every(function (o) { return /^<svg/.test(o.t); });
    return '<div class="opsi' + (gambar ? " gambar" : "") + '"' + (bisaKlik ? ' role="radiogroup" aria-label="Pilihan jawaban"' : "") + ">" + s.opts.map(function (o, j) {
      var t = terbuka ? tandaOp(s, j, a) : { kls: "", ket: "" };
      var isi = '<span class="huruf">' + HURUF[j] + '</span><span class="op-teks">' + o.t + '</span><span class="bobot">' + t.ket + "</span>";
      if (!bisaKlik) return '<div class="op' + t.kls + (a === j ? " pilih" : "") + '">' + isi + "</div>";
      return '<button type="button" class="op' + t.kls + '" role="radio" aria-checked="' + (a === j) + '" data-aksi="op" data-i="' + j + '"' + (terbuka ? " disabled" : "") + ">" + isi + "</button>";
    }).join("") + "</div>";
  }

  function bahasHtml(s, a) {
    var kls = "", judul = "Pembahasan";
    if (a != null) {
      var poin = s.opts[a].s;
      if (s.sub === "TKP") { judul = "Pembahasan · " + poin + " dari 5 poin"; kls = poin === 5 ? " benar" : poin <= 2 ? " salah" : ""; }
      else { judul = poin === 5 ? "Benar" : "Belum tepat"; kls = poin === 5 ? " benar" : " salah"; }
    }
    return '<div class="bahas' + kls + '"><b class="judul">' + judul + "</b>" + (s.exp || "Pembahasan belum tersedia untuk soal ini.") + "</div>";
  }

  function gambarSoal() {
    var p = sesi.paket, i = sesi.idx, n = p.soal.length, s = p.soal[i], a = sesi.jawab[i], terbuka = p.langsung && sesi.kunci[i];
    var target = CPNS.SUB[s.sub].target;
    var h = '<div class="naskah-kepala"><span class="nomor">' + (i + 1) + "<small>/" + n + '</small></span><span class="cap">' + s.sub + "</span>" +
      (p.mode === "latihan" ? '<span class="redup" style="font-size:.875rem">' + esc(CPNS.namaTopik(s.sub, s.topic)) + "</span>" : "") +
      '<span class="cap ragu" id="cap-ragu"' + (sesi.ragu[i] ? "" : " hidden") + ">RAGU</span>" +
      (laju ? '<div class="takar" id="takar"><div class="takar-teks"><span id="takar-kini">0:00</span><span>target ' + mmss(target) + '</span></div><div class="takar-jalur"><i id="takar-isi"></i></div></div>' : "") +
      "</div>" + '<div class="soal">' + s.q + "</div>" + opsiHtml(s, a, terbuka, true) + (terbuka ? bahasHtml(s, a) : "") +
      '<div class="naskah-kaki"><button type="button" class="tb" data-aksi="sebelum"' + (i === 0 ? " disabled" : "") + ">← Sebelumnya</button>" +
      '<button type="button" class="tb tb-ragu" id="tb-ragu" data-aksi="ragu" aria-pressed="' + !!sesi.ragu[i] + '">Ragu-ragu</button><span class="renggang"></span>' +
      '<button type="button" class="tb tb-utama" id="tb-lanjut" data-aksi="lanjut">' + (i === n - 1 ? "Selesai" : "Berikutnya →") + "</button></div>";
    el.naskah.innerHTML = h;
    segarkanLjk(); perbaruiJam();
  }

  function perbaruiJam() {
    var p = sesi.paket, pakai = sesi.pakai / 1000, i = sesi.idx, s = p.soal[i];
    if (p.berwaktu) {
      var sisa = p.durasi - pakai;
      el.jam.textContent = mmss(sisa);
      el.jam.classList.toggle("genting", sisa <= Math.min(300, p.durasi * 0.1));
    } else el.jam.textContent = mmss(pakai);
    if (!laju) return;
    var t = CPNS.SUB[s.sub].target, l = sesi.lama[i] / 1000, tk = $("#takar");
    if (tk) {
      $("#takar-kini").textContent = mmss(l);
      $("#takar-isi").style.width = Math.min(100, l / t * 100) + "%";
      tk.classList.toggle("lewat", l > t);
    }
    /* laju keseluruhan: jatah waktu soal yang sudah terjawab dibanding waktu yang sudah terpakai */
    var jatah = 0, nj = 0;
    sesi.jawab.forEach(function (a, k) { if (a != null) { jatah += CPNS.SUB[p.soal[k].sub].target; nj++; } });
    if (!nj) { el.laju.hidden = true; return; }
    var beda = jatah - pakai;
    el.laju.hidden = false;
    el.laju.className = "laju" + (beda >= 15 ? " cepat" : beda <= -15 ? " lambat" : "");
    el.laju.textContent = beda >= 15 ? "hemat " + mmss(beda) : beda <= -15 ? "tertinggal " + mmss(-beda) : "sesuai target";
  }

  function detakan() {
    if (!sesi) return;
    var kini = performance.now(), d = Math.min(kini - tAkhir, 30000), p = sesi.paket, i = sesi.idx;
    tAkhir = kini;
    sesi.pakai += d;
    if (!(p.langsung && sesi.kunci[i])) sesi.lama[i] += d;      /* waktu membaca pembahasan tidak dihitung sebagai waktu soal */
    perbaruiJam();
    if (p.berwaktu && sesi.pakai >= p.durasi * 1000) { habisWaktu(); return; }
    if (kini - simpanAkhir > 5000) { simpanAkhir = kini; S.setSesi(sesi); }
  }

  function pindah(i) {
    var n = sesi.paket.soal.length;
    if (i < 0 || i >= n || i === sesi.idx) return;
    sesi.idx = i;
    gambarSoal();
    el.ljk.classList.remove("buka");
    window.scrollTo(0, 0);
  }

  function pilihOp(j) {
    var p = sesi.paket, i = sesi.idx;
    if (j >= p.soal[i].opts.length || (p.langsung && sesi.kunci[i])) return;
    sesi.jawab[i] = j;
    if (p.langsung) {
      sesi.kunci[i] = true;
      gambarSoal();
      var lanjut = $("#tb-lanjut"); if (lanjut) lanjut.focus({ preventScroll: true });
    } else {
      $$(".op", el.naskah).forEach(function (b, k) { b.setAttribute("aria-checked", String(k === j)); });
      segarkanLjk(); perbaruiJam();
    }
    S.setSesi(sesi);
  }

  function gantiRagu() {
    var i = sesi.idx;
    sesi.ragu[i] = !sesi.ragu[i];
    $("#tb-ragu").setAttribute("aria-pressed", String(sesi.ragu[i]));
    $("#cap-ragu").hidden = !sesi.ragu[i];
    segarkanLjk(); S.setSesi(sesi);
  }

  function mintaSelesai() {
    var p = sesi.paket, n = p.soal.length, kosong = hitung(sesi.jawab, function (a) { return a == null; }), ragu = hitung(sesi.ragu, Boolean);
    tanya({
      judul: "Selesaikan sekarang?",
      isi: '<dl class="rincian"><dt>Terjawab</dt><dd>' + (n - kosong) + " dari " + n + "</dd><dt>Belum dijawab</dt><dd>" + kosong + "</dd><dt>Ragu-ragu</dt><dd>" + ragu + "</dd>" +
        (p.berwaktu ? "<dt>Sisa waktu</dt><dd>" + mmss(p.durasi - sesi.pakai / 1000) + "</dd>" : "") + "</dl>",
      ya: "Selesaikan", tidak: "Kembali"
    }).then(function (ya) { if (ya && sesi) selesaikan(); });
  }

  function habisWaktu() {
    berhentiDetak(true);
    tanya({ judul: "Waktu habis", isi: "<p>Jawaban yang sudah terisi langsung dinilai.</p>", ya: "Lihat hasil", tidak: false }).then(function () { if (sesi) selesaikan(); });
  }

  function selesaikan() {
    berhentiDetak(false);
    var p = sesi.paket, n = E.nilai(p, sesi.jawab, sesi.lama);
    var ringkas = {
      id: sesi.id, waktu: Date.now(), mode: p.mode, nama: p.nama, kode: p.kode, kisi: p.kisi,
      cfg: { pilihan: p.pilihan, n: p.soal.length, langsung: p.langsung, berwaktu: p.berwaktu },
      n: p.soal.length, durasi: p.durasi, berwaktu: p.berwaktu, pakai: Math.round(sesi.pakai / 1000),
      sub: n.sub, topik: n.topik, total: n.total, maks: n.maks, penuh: n.penuh, lulus: n.lulus, kurang: n.kurang
    };
    S.tambahRiwayat(ringkas, { ringkas: ringkas, paket: p, jawab: sesi.jawab, ragu: sesi.ragu, lama: sesi.lama });
    S.hapusSesi();
    var id = sesi.id; sesi = null;
    location.hash = "#/hasil/" + id;
  }

  aksi.op = function (t) { pilihOp(Number(t.getAttribute("data-i"))); };
  aksi.ke = function (t) { pindah(Number(t.getAttribute("data-i"))); };
  aksi.sebelum = function () { pindah(sesi.idx - 1); };
  aksi.lanjut = function () { if (sesi.idx === sesi.paket.soal.length - 1) mintaSelesai(); else pindah(sesi.idx + 1); };
  aksi.ragu = gantiRagu;
  aksi.selesai = mintaSelesai;
  aksi.nomor = function () { el.ljk.classList.toggle("buka"); };

  document.addEventListener("keydown", function (e) {
    if (!sesi || !document.body.classList.contains("sedang-ujian") || dlg.open) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, k = String(e.key || "").toLowerCase();
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var j = "abcde".indexOf(k);
    if (k.length !== 1) j = -1;
    if (j < 0 && /^[1-5]$/.test(k)) j = Number(k) - 1;
    if (j >= 0) { pilihOp(j); e.preventDefault(); }
    else if (k === "arrowright") { pindah(sesi.idx + 1); e.preventDefault(); }
    else if (k === "arrowleft") { pindah(sesi.idx - 1); e.preventDefault(); }
    else if (k === "r") { gantiRagu(); e.preventDefault(); }
    else if (k === "escape") el.ljk.classList.remove("buka");
    else if (k === "enter" && (!t || !t.closest || !t.closest("button, a") || t.closest(".op"))) {
      e.preventDefault();
      if (sesi.idx < sesi.paket.soal.length - 1) pindah(sesi.idx + 1); else mintaSelesai();
    }
  });
  window.addEventListener("pagehide", function () { if (sesi) S.setSesi(sesi); });
  document.addEventListener("visibilitychange", function () { if (sesi && document.hidden) S.setSesi(sesi); });

  /* ==================================================================
     HASIL
  ================================================================== */
  var tinjau = { id: null, saring: "tinjau", tampil: 20 };

  function perluTinjau(s, a) { return a != null && (s.sub === "TKP" ? s.opts[a].s <= 3 : s.opts[a].s !== 5); }

  function kartuSub(k, x, penuh) {
    var info = CPNS.SUB[k], rata = x.n ? x.waktu / x.n : 0, setara = E.setara(k, x), cukup = (penuh ? x.skor : setara) >= info.ambang;
    var h = '<article class="lembar kartu-sub"><header><b>' + k + "</b><span>" + esc(info.nama) + "</span></header>" +
      '<div class="angka">' + x.skor + "<small>/ " + x.maks + "</small></div><div>" + batangSub(k, x, penuh) +
      '<div class="batang-ket"><span>' + (penuh ? (cukup ? "di atas ambang" : "kurang " + (info.ambang - x.skor) + " poin") : "setara " + setara + "/" + info.maks) + "</span><span>ambang " + info.ambang + "</span></div></div><dl>";
    if (k === "TKP") h += "<dt>Rata-rata poin</dt><dd>" + U.num(x.n ? x.skor / x.n : 0, 1) + " / 5</dd>";
    else h += "<dt>Benar</dt><dd>" + x.benar + " dari " + x.n + "</dd>";
    h += "<dt>Dijawab</dt><dd>" + x.dijawab + " dari " + x.n + "</dd>" +
      "<dt>Rata-rata per soal</dt><dd" + (rata > info.target ? ' class="lambat"' : "") + ">" + mmss(rata) + "</dd><dt>Target per soal</dt><dd>" + mmss(info.target) + "</dd></dl></article>";
    return h;
  }

  function tabelTopik(r) {
    var h = '<div class="lembar tabel-gulung"><table class="tabel"><thead><tr><th>Materi</th><th class="kanan">Soal</th><th>Ketepatan</th><th class="kanan">Rata-rata waktu</th><th class="kanan">Target</th></tr></thead><tbody>';
    CPNS.URUTAN.forEach(function (k) {
      var baris = "";
      CPNS.SUB[k].topik.forEach(function (t) {
        var x = r.topik[k + "/" + t.key]; if (!x) return;
        var pr = persen(x.poin, x.maks), rata = x.waktu / x.n, target = CPNS.SUB[k].target;
        baris += "<tr><td>" + esc(t.nama) + '</td><td class="kanan">' + x.n + '</td><td><span class="mini-batang"><i style="width:' + pr + '%"></i></span><span class="mono">' + pr + "%</span></td>" +
          '<td class="kanan' + (rata > target ? " lambat" : "") + '">' + mmss(rata) + '</td><td class="kanan redup">' + mmss(target) + "</td></tr>";
      });
      if (baris) h += '<tr class="sub-baris"><td colspan="5">' + k + "</td></tr>" + baris;
    });
    return h + "</tbody></table></div>";
  }

  function daftarTinjau(d) {
    var p = d.paket, SARING = {
      tinjau: ["Perlu ditinjau", function (s, i) { return perluTinjau(s, d.jawab[i]); }],
      kosong: ["Kosong", function (s, i) { return d.jawab[i] == null; }],
      ragu: ["Ragu-ragu", function (s, i) { return !!d.ragu[i]; }],
      lambat: ["Lewat target", function (s, i) { return d.lama[i] / 1000 > CPNS.SUB[s.sub].target; }],
      semua: ["Semua", function () { return true; }]
    };
    var h = '<div class="saring" role="group" aria-label="Saring soal">', kunci;
    for (kunci in SARING) {
      h += '<button type="button" class="tb tb-kecil" data-aksi="saring" data-s="' + kunci + '" aria-pressed="' + (tinjau.saring === kunci) + '"' +
        (tinjau.saring === kunci ? ' style="background:var(--tinta);color:var(--lembar);border-color:var(--tinta)"' : "") + ">" +
        SARING[kunci][0] + " " + hitung(p.soal, SARING[kunci][1]) + "</button>";
    }
    h += "</div>";
    var idx = [];
    p.soal.forEach(function (s, i) { if (SARING[tinjau.saring][1](s, i)) idx.push(i); });
    if (!idx.length) return h + '<div class="lembar kosong" style="margin-top:12px"><b>Tidak ada soal pada saringan ini</b></div>';
    h += '<div class="tinjau" style="margin-top:12px">';
    idx.slice(0, tinjau.tampil).forEach(function (i) {
      var s = p.soal[i], a = d.jawab[i], lama = d.lama[i] / 1000, lewat = lama > CPNS.SUB[s.sub].target, tanda;
      if (a == null) tanda = '<span class="tanda k">KOSONG</span>';
      else if (s.sub === "TKP") tanda = '<span class="tanda ' + (s.opts[a].s === 5 ? "b" : s.opts[a].s <= 2 ? "s" : "k") + '">' + s.opts[a].s + " POIN</span>";
      else tanda = s.opts[a].s === 5 ? '<span class="tanda b">BENAR</span>' : '<span class="tanda s">SALAH</span>';
      h += '<article class="lembar tinjau-soal"><div class="tinjau-kepala"><b>' + (i + 1) + '</b><span class="cap">' + s.sub + "</span><span>" + esc(CPNS.namaTopik(s.sub, s.topic)) + "</span>" +
        (d.ragu[i] ? '<span class="tanda r">RAGU</span>' : "") + '<span class="renggang"></span><span class="mono' + (lewat ? " lambat" : " redup") + '">' + mmss(lama) + "</span>" + tanda + "</div>" +
        '<div class="soal">' + s.q + "</div>" + opsiHtml(s, a, true, false) + bahasHtml(s, null) + "</article>";
    });
    h += "</div>";
    if (idx.length > tinjau.tampil) h += '<p style="margin-top:16px;text-align:center"><button type="button" class="tb" data-aksi="tinjau-lagi">Tampilkan ' + Math.min(20, idx.length - tinjau.tampil) + " soal berikutnya</button></p>";
    return h;
  }

  function halHasil(id) {
    var r = S.riwayat().filter(function (x) { return x.id === id; })[0], d = S.detail(id);
    if (!r && d) r = d.ringkas;
    if (!r) {
      app.innerHTML = '<div class="halaman"><div class="lembar kosong"><b>Hasil tidak ditemukan</b><p style="margin-top:16px"><a class="tb" href="#/">Ke beranda</a></p></div></div>';
      return;
    }
    if (tinjau.id !== id) {
      tinjau = { id: id, saring: "tinjau", tampil: 20 };
      if (d && !hitung(d.paket.soal, function (s, i) { return perluTinjau(s, d.jawab[i]); })) tinjau.saring = "semua";
    }
    var putusan;
    if (r.penuh) {
      putusan = r.lulus ? '<span class="putusan lolos">Lolos ambang batas</span>'
        : '<span class="putusan belum">Belum lolos: ' + r.kurang.map(function (k) { return k + " kurang " + (CPNS.SUB[k].ambang - r.sub[k].skor); }).join(", ") + "</span>";
    } else putusan = '<span class="putusan netral">' + persen(r.total, r.maks) + "% dari nilai maksimal paket ini</span>";
    var h = '<div class="halaman"><div class="hasil-atas"><div><p class="label">Hasil · ' + esc(r.nama) + '</p><div class="skor-besar" style="margin:8px 0 12px">' + r.total + "<small>/ " + r.maks + "</small></div>" + putusan +
      '<div class="hasil-meta"><span>' + tgl(r.waktu) + '</span><span>Kode paket <b class="mono">' + esc(r.kode) + "</b></span><span>Waktu " + mmss(r.pakai) + (r.berwaktu === false ? "" : " dari " + mmss(r.durasi)) + "</span><span>Kisi-kisi " + esc(r.kisi) + "</span></div></div>" +
      '<div class="hasil-aksi"><button type="button" class="tb" data-aksi="ulang" data-id="' + esc(r.id) + '">Ulangi paket ini</button><button type="button" class="tb tb-utama" data-aksi="baru" data-id="' + esc(r.id) + '">Paket baru</button></div></div><div class="tiga">';
    CPNS.URUTAN.forEach(function (k) { if (r.sub[k] && r.sub[k].n) h += kartuSub(k, r.sub[k], r.penuh); });
    h += '</div><section class="bagian"><header><h2>Ketepatan dan laju per materi</h2></header>' + tabelTopik(r) + "</section>" +
      '<section class="bagian" id="bagian-tinjau"><header><h2>Pembahasan</h2></header>' +
      (d ? daftarTinjau(d) : '<div class="lembar kosong"><b>Rincian soal sudah tidak disimpan</b>Hanya 6 percobaan terakhir yang disimpan lengkap.</div>') +
      "</section></div>";
    app.innerHTML = h;
  }

  aksi.saring = function (t) { tinjau.saring = t.getAttribute("data-s"); tinjau.tampil = 20; segarkanTinjau(); };
  aksi["tinjau-lagi"] = function () { tinjau.tampil += 20; segarkanTinjau(); };
  function segarkanTinjau() {
    var d = S.detail(tinjau.id), b = $("#bagian-tinjau");
    if (d && b) b.innerHTML = "<header><h2>Pembahasan</h2></header>" + daftarTinjau(d);
  }
  function mulaiDariRiwayat(id, samaKode) {
    var r = S.riwayat().filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    var cfg = { mode: r.mode, kisi: r.kisi };
    if (r.mode === "latihan") { cfg.pilihan = r.cfg.pilihan; cfg.n = r.cfg.n; cfg.langsung = r.cfg.langsung; cfg.berwaktu = r.cfg.berwaktu; }
    mulai(cfg, samaKode ? r.kode : "");
  }
  aksi.ulang = function (t) { mulaiDariRiwayat(t.getAttribute("data-id"), true); };
  aksi.baru = function (t) { mulaiDariRiwayat(t.getAttribute("data-id"), false); };

  /* ==================================================================
     RIWAYAT
  ================================================================== */
  function grafik(riw) {
    var data = riw.slice(0, 24).reverse(), n = data.length, L = 36, R = 700, T = 16, B = 168;
    function x(i) { return n === 1 ? (L + R) / 2 : L + (R - L) * i / (n - 1); }
    function y(v) { return B - (B - T) * v / 100; }
    var h = '<svg viewBox="0 0 720 200" role="img" aria-label="Grafik persentase skor ' + n + ' percobaan terakhir">';
    [0, 25, 50, 75, 100].forEach(function (v) {
      h += '<line class="sumbu" x1="' + L + '" x2="' + R + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + "</text>";
    });
    var pts = data.map(function (r, i) { return [x(i), y(persen(r.total, r.maks))]; });
    if (n > 1) h += '<polyline class="garis" points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
    data.forEach(function (r, i) {
      h += '<circle class="titik-g' + (r.penuh ? " penuh" : "") + '" cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="4.5"><title>' + esc(r.nama) + ", " + tgl(r.waktu) + ": " + persen(r.total, r.maks) + "%</title></circle>";
    });
    var akhir = pts[n - 1];
    h += '<text class="nilai" x="' + akhir[0].toFixed(1) + '" y="' + (akhir[1] - 10).toFixed(1) + '" text-anchor="' + (n === 1 ? "middle" : "end") + '">' + persen(data[n - 1].total, data[n - 1].maks) + "%</text>";
    h += '<text x="' + (n === 1 ? (L + R) / 2 : L) + '" y="190" text-anchor="' + (n === 1 ? "middle" : "start") + '">' + tgl(data[0].waktu, true) + "</text>";
    if (n > 1) h += '<text x="' + R + '" y="190" text-anchor="end">' + tgl(data[n - 1].waktu, true) + "</text>";
    return h + "</svg>";
  }

  function halRiwayat() {
    var riw = S.riwayat();
    var h = '<div class="halaman"><div class="kepala-halaman"><div><h1>Riwayat</h1>' + (S.permanen ? "" : "<p>Peramban ini menolak penyimpanan, jadi riwayat hilang saat halaman ditutup.</p>") + "</div>" +
      (riw.length ? '<button type="button" class="tb tb-bahaya" data-aksi="hapus-riwayat">Hapus riwayat</button>' : "") + "</div>";
    if (!riw.length) {
      app.innerHTML = h + '<div class="lembar kosong"><b>Belum ada percobaan</b><p style="margin-top:16px"><a class="tb tb-utama" href="#/">Mulai latihan</a></p></div></div>';
      return;
    }
    h += '<section class="lembar"><div class="panel-judul"><h2>Persentase skor</h2><span class="redup" style="font-size:.8125rem">titik penuh = simulasi, titik kosong = sprint atau latihan</span></div><div class="grafik">' + grafik(riw) + "</div></section>" +
      '<section class="bagian"><div class="lembar tabel-gulung"><table class="tabel"><thead><tr><th>Waktu</th><th>Jenis</th><th>Kode</th><th class="kanan">TWK</th><th class="kanan">TIU</th><th class="kanan">TKP</th><th class="kanan">Total</th><th class="kanan">Durasi</th><th>Hasil</th></tr></thead><tbody>';
    riw.forEach(function (r) {
      function sel(k) { var x = r.sub[k]; return '<td class="kanan">' + (x && x.n ? x.skor + '<span class="redup">/' + x.maks + "</span>" : "–") + "</td>"; }
      h += '<tr class="tautan" data-aksi="buka-hasil" data-id="' + esc(r.id) + '"><td><a href="#/hasil/' + esc(r.id) + '" style="color:inherit;text-decoration:none">' + tgl(r.waktu) + "</a></td><td>" + esc(r.nama) + '</td><td class="mono">' + esc(r.kode) + "</td>" +
        sel("TWK") + sel("TIU") + sel("TKP") + '<td class="kanan"><b>' + r.total + '</b><span class="redup">/' + r.maks + '</span></td><td class="kanan">' + mmss(r.pakai) + "</td><td>" +
        (r.penuh ? (r.lulus ? '<span class="tanda b">LOLOS</span>' : '<span class="tanda s">BELUM</span>') : '<span class="tanda k">' + persen(r.total, r.maks) + "%</span>") + "</td></tr>";
    });
    app.innerHTML = h + "</tbody></table></div></section></div>";
  }
  aksi["buka-hasil"] = function (t, e) { if (!e.target.closest("a")) location.hash = "#/hasil/" + t.getAttribute("data-id"); };
  aksi["hapus-riwayat"] = function () {
    tanya({ judul: "Hapus semua riwayat?", isi: "<p>Semua hasil dan pembahasan yang tersimpan di peramban ini akan dihapus dan tidak bisa dikembalikan.</p>", ya: "Hapus", bahaya: true }).then(function (ya) {
      if (ya) { S.hapusRiwayat(); halRiwayat(); }
    });
  };

  /* ==================================================================
     BANK SOAL
  ================================================================== */
  var pesanBank = null;       /* { jenis: "sukses" | "galat", teks } */
  var borangAkhir = null;     /* kelompok dan materi yang terakhir dipakai, agar tidak perlu memilih ulang */

  function borangKustom() {
    var h = '<form class="borang" data-form="kustom" novalidate><div class="dua-kolom">' +
      '<label class="blok">Kelompok<select class="masukan" name="sub" data-ubah="sub-kustom">' + CPNS.URUTAN.map(function (k) { return '<option value="' + k + '">' + k + " · " + esc(CPNS.SUB[k].nama) + "</option>"; }).join("") + "</select></label>" +
      '<label class="blok">Materi<select class="masukan" name="topic" id="k-topik"></select></label></div>' +
      '<label class="blok">Soal<textarea class="masukan" name="q" rows="3" required></textarea></label>' +
      '<div class="tumpuk" style="--jarak:8px"><span class="label" id="k-ket"></span><div id="k-pilihan" class="tumpuk" style="--jarak:8px"></div></div>' +
      '<label class="blok">Pembahasan (boleh kosong)<textarea class="masukan" name="exp" rows="2"></textarea></label>' +
      '<div><button type="submit" class="tb tb-utama">Simpan soal</button></div></form>';
    return h;
  }
  function segarkanBorang() {
    var f = $('[data-form="kustom"]'); if (!f) return;
    if (borangAkhir) { f.elements.sub.value = borangAkhir.sub; }
    var sub = f.elements.sub.value, tkp = sub === "TKP";
    $("#k-topik").innerHTML = CPNS.SUB[sub].topik.map(function (t) { return '<option value="' + t.key + '">' + esc(t.nama) + "</option>"; }).join("");
    if (borangAkhir) { f.elements.topic.value = borangAkhir.topic; borangAkhir = null; }
    $("#k-ket").textContent = tkp ? "Pilihan jawaban dan bobotnya (1–5, masing-masing sekali)" : "Pilihan jawaban, tandai satu yang benar";
    var lama = $$('#k-pilihan input[type="text"]').map(function (i) { return i.value; });
    $("#k-pilihan").innerHTML = [0, 1, 2, 3, 4].map(function (j) {
      return '<div class="pilihan-baris"><span class="huruf">' + HURUF[j] + '</span><input type="text" class="masukan" name="o' + j + '" aria-label="Pilihan ' + HURUF[j] + '" value="' + esc(lama[j] || "") + '">' +
        (tkp ? '<select class="masukan" name="w' + j + '" aria-label="Bobot pilihan ' + HURUF[j] + '">' + [5, 4, 3, 2, 1].map(function (w) { return '<option value="' + w + '"' + (w === 5 - j ? " selected" : "") + ">" + w + " poin</option>"; }).join("") + "</select>"
          : '<label class="centang"><input type="radio" name="ans" value="' + j + '"' + (j === 0 ? " checked" : "") + "> Benar</label>") + "</div>";
    }).join("");
  }
  ubah["sub-kustom"] = segarkanBorang;

  kirim.kustom = function (f) {
    var sub = f.elements.sub.value, it = { id: "ks-" + Date.now().toString(36), sub: sub, topic: f.elements.topic.value, q: f.elements.q.value.trim(), opts: [], exp: f.elements.exp.value.trim() }, j;
    for (j = 0; j < 5; j++) it.opts.push(f.elements["o" + j].value.trim());
    if (sub === "TKP") { it.w = []; for (j = 0; j < 5; j++) it.w.push(Number(f.elements["w" + j].value)); }
    else it.ans = Number(f.elements.ans.value);
    var err = CPNS.bank.periksa(it);
    if (!err && hitung(it.opts, function (o, k) { return it.opts.indexOf(o) !== k; })) err = "ada pilihan yang sama persis";
    if (err) { pesanBank = { jenis: "galat", teks: "Soal belum bisa disimpan: " + err + "." }; segarkanPesan(); return; }
    if (!S.setKustom(S.kustom().concat([it]))) { pesanBank = { jenis: "galat", teks: "Penyimpanan peramban penuh. Ekspor lalu hapus sebagian soal atau riwayat." }; segarkanPesan(); return; }
    S.muatKustom();
    borangAkhir = { sub: it.sub, topic: it.topic };
    pesanBank = { jenis: "sukses", teks: "Soal tersimpan." };
    halBank();
    var q = $('[data-form="kustom"] textarea[name="q"]'); if (q) q.focus({ preventScroll: true });
  };
  function segarkanPesan() {
    var p = $("#pesan-bank"); if (!p) return;
    p.hidden = !pesanBank;
    if (pesanBank) { p.className = "pesan " + pesanBank.jenis; p.textContent = pesanBank.teks; }
  }
  aksi["hapus-kustom"] = function (t) {
    var id = t.getAttribute("data-id");
    S.setKustom(S.kustom().filter(function (x) { return x.id !== id; }));
    S.muatKustom(); pesanBank = null; halBank();
  };
  aksi.ekspor = function () {
    var blob = new Blob([JSON.stringify(S.kustom(), null, 2)], { type: "application/json" }), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "sipalingasn-soal-saya.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  };
  aksi.impor = function () { $("#berkas-impor").click(); };
  ubah.impor = function (t) {
    var file = t.files && t.files[0]; if (!file) return;
    var baca = new FileReader();
    baca.onload = function () {
      var masuk = 0, tolak = 0, list;
      try { list = JSON.parse(String(baca.result)); } catch (e) { list = null; }
      if (!Array.isArray(list)) { pesanBank = { jenis: "galat", teks: "Berkas bukan daftar soal berformat JSON." }; halBank(); return; }
      var ada = S.kustom(), id = {};
      ada.forEach(function (x) { id[x.id] = 1; });
      list.forEach(function (x) {
        if (CPNS.bank.periksa(x) || id[x.id]) { tolak++; return; }
        var it = { id: String(x.id), sub: x.sub, topic: x.topic, q: String(x.q), opts: x.opts.map(String), exp: String(x.exp || "") };
        if (x.sub === "TKP") it.w = x.w.map(Number); else it.ans = Number(x.ans);
        id[it.id] = 1; ada.push(it); masuk++;
      });
      if (masuk && !S.setKustom(ada)) pesanBank = { jenis: "galat", teks: "Penyimpanan peramban penuh, impor dibatalkan." };
      else pesanBank = { jenis: masuk ? "sukses" : "galat", teks: masuk + " soal ditambahkan" + (tolak ? ", " + tolak + " dilewati karena formatnya salah atau id-nya sudah ada" : "") + "." };
      S.muatKustom(); halBank();
    };
    baca.readAsText(file);
  };
  ubah.kisi = function (t) { S.setAtur({ kisi: t.value }); pesanBank = null; halBank(); };
  ubah.tema = function (t) { S.setAtur({ tema: t.value }); pasangTema(t.value); };
  ubah.laju = function (t) { S.setAtur({ laju: t.checked }); };

  function ruas(nama, nilai, pilihan) {
    return '<div class="ruas">' + pilihan.map(function (p) {
      return '<label><input type="radio" name="' + nama + '" data-ubah="' + nama + '" value="' + p[0] + '"' + (nilai === p[0] ? " checked" : "") + "><span>" + p[1] + "</span></label>";
    }).join("") + "</div>";
  }

  function halBank() {
    var atur = S.atur(), isi = E.isiBank(), kustom = S.kustom(), nBank = CPNS.bank.items.length, nGen = CPNS.gen.list.length;
    var h = '<div class="halaman"><div class="kepala-halaman"><div><h1>Bank soal</h1><p>' + nBank + " soal tersimpan · " + nGen + " pembuat soal otomatis</p></div></div>" +
      '<div class="dua"><div class="tumpuk" style="--jarak:24px"><div class="lembar tabel-gulung"><table class="tabel"><thead><tr><th>Materi</th><th class="kanan">Per simulasi</th><th class="kanan">Bank</th><th>Pembuat otomatis</th></tr></thead><tbody>';
    isi.forEach(function (g) {
      h += '<tr class="sub-baris"><td colspan="4">' + g.sub + " · " + esc(CPNS.SUB[g.sub].nama) + "</td></tr>";
      g.topik.forEach(function (t) {
        var jatah = CPNS.jatah(t, atur.kisi);
        h += "<tr><td>" + esc(t.nama) + '</td><td class="kanan">' + (jatah || '<span class="redup">latihan saja</span>') + '</td><td class="kanan">' + (t.bank || '<span class="redup">–</span>') + '</td><td class="gen-daftar">' +
          (t.gen.length ? t.gen.map(function (x) { return esc(x.nama); }).join(", ") : "–") + "</td></tr>";
      });
    });
    h += "</tbody></table></div>";
    if (CPNS.bank.galat.length) {
      h += '<div class="pesan galat"><b>' + CPNS.bank.galat.length + " soal di berkas data dilewati karena formatnya salah:</b><br>" + CPNS.bank.galat.slice(0, 8).map(esc).join("<br>") + "</div>";
    }
    h += '</div><div class="tumpuk" style="--jarak:24px"><section class="lembar isi-lembar"><h2 style="margin-bottom:16px">Pengaturan</h2>' +
      '<div class="atur-baris"><div>Kisi-kisi<small>2026: induktif, matriks · 2024: analogi kata, ketidaksamaan</small></div>' + ruas("kisi", atur.kisi, [["2026", "2026"], ["2024", "2024"]]) + "</div>" +
      '<div class="atur-baris"><div>Penunjuk laju per soal</div><label class="centang"><input type="checkbox" data-ubah="laju"' + (atur.laju ? " checked" : "") + "> Tampilkan</label></div>" +
      '<div class="atur-baris"><div>Tema</div>' + ruas("tema", atur.tema, [["auto", "Otomatis"], ["terang", "Terang"], ["gelap", "Gelap"]]) + "</div></section></div></div>" +
      '<section class="bagian"><header><h2>Soal buatan sendiri</h2><p>' + kustom.length + " soal</p></header>" +
      '<div class="dua"><div class="lembar isi-lembar tumpuk"><p class="pesan" id="pesan-bank" hidden></p>' + borangKustom() + "</div>" +
      '<div class="lembar"><div class="isi-lembar" style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="tb" data-aksi="impor">Impor JSON</button><button type="button" class="tb" data-aksi="ekspor"' + (kustom.length ? "" : " disabled") + ">Ekspor JSON</button>" +
      '<input type="file" id="berkas-impor" data-ubah="impor" accept="application/json,.json" hidden></div>';
    if (!kustom.length) h += '<div class="kosong" style="padding-top:8px"><b>Belum ada soal buatan sendiri</b></div>';
    else {
      h += '<table class="tabel"><tbody>' + kustom.slice().reverse().map(function (x) {
        var q = x.q.length > 90 ? x.q.slice(0, 90) + "…" : x.q;
        return "<tr><td>" + esc(q) + '<br><small class="redup">' + x.sub + " · " + esc(CPNS.namaTopik(x.sub, x.topic)) + '</small></td><td class="kanan"><button type="button" class="tb tb-kecil tb-bahaya" data-aksi="hapus-kustom" data-id="' + esc(x.id) + '">Hapus</button></td></tr>';
      }).join("") + "</tbody></table>";
    }
    app.innerHTML = h + "</div></div></section></div>";
    segarkanBorang(); segarkanPesan();
  }

  rute();
})();
