/* SipalingASN — penyimpanan di peramban (localStorage)
   Menyimpan pengaturan, sesi yang sedang berjalan, riwayat hasil,
   soal tambahan buatan sendiri, dan catatan soal yang sudah pernah muncul. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS;
  var P = "pacu-skd:";
  var mem = {};
  var ls = null;
  try { ls = root.localStorage; ls.setItem(P + "uji", "1"); ls.removeItem(P + "uji"); } catch (e) { ls = null; }

  function baca(k, d) {
    try {
      var v = ls ? ls.getItem(P + k) : mem[k];
      return v == null ? d : JSON.parse(v);
    } catch (e) { return d; }
  }
  function tulis(k, v) {
    var s = JSON.stringify(v);
    try { if (ls) ls.setItem(P + k, s); else mem[k] = s; return true; }
    catch (e) { return false; }
  }
  function hapus(k) { try { if (ls) ls.removeItem(P + k); else delete mem[k]; } catch (e) { /* abaikan */ } }

  var BAWAAN = { tema: "auto", kisi: "2026", laju: true };
  var MAKS_RIWAYAT = 60, MAKS_DETAIL = 6;

  var S = (CPNS.store = {
    permanen: !!ls,

    atur: function () {
      var a = baca("atur", {}), o = {}, k;
      for (k in BAWAAN) o[k] = a[k] == null ? BAWAAN[k] : a[k];
      return o;
    },
    setAtur: function (ubah) {
      var a = S.atur(), k;
      for (k in ubah) a[k] = ubah[k];
      tulis("atur", a);
      return a;
    },

    /* sesi yang sedang dikerjakan (agar aman bila halaman tertutup) */
    sesi: function () { return baca("sesi", null); },
    setSesi: function (s) { return tulis("sesi", s); },
    hapusSesi: function () { hapus("sesi"); },

    /* riwayat: ringkasan semua percobaan; detail soal hanya untuk beberapa yang terbaru */
    riwayat: function () { return baca("riwayat", []); },
    tambahRiwayat: function (ringkas, detail) {
      var r = S.riwayat();
      r.unshift(ringkas);
      if (r.length > MAKS_RIWAYAT) r.length = MAKS_RIWAYAT;
      tulis("riwayat", r);
      var idx = baca("detail-idx", []);
      idx.unshift(ringkas.id);
      while (idx.length > MAKS_DETAIL) hapus("detail:" + idx.pop());
      /* bila ruang penyimpanan penuh, buang detail terlama sampai muat */
      while (!tulis("detail:" + ringkas.id, detail) && idx.length > 1) hapus("detail:" + idx.pop());
      tulis("detail-idx", idx);
    },
    detail: function (id) { return baca("detail:" + id, null); },
    hapusRiwayat: function () {
      baca("detail-idx", []).forEach(function (id) { hapus("detail:" + id); });
      hapus("detail-idx"); hapus("riwayat"); hapus("pernah");
    },

    /* soal buatan sendiri */
    kustom: function () { return baca("kustom", []); },
    setKustom: function (list) { return tulis("kustom", list); },

    /* id soal bank yang pernah muncul → urutan kemunculan terakhir */
    pernah: function () { return baca("pernah", { n: 0, id: {} }); },
    catatPernah: function (ids) {
      var p = S.pernah();
      p.n += 1;
      ids.forEach(function (id) { p.id[id] = p.n; });
      tulis("pernah", p);
    }
  });

  /* muat soal buatan sendiri ke bank (dipanggil saat mulai dan setiap kali berubah) */
  S.muatKustom = function () {
    CPNS.bank.hapusAsal("kustom");
    CPNS.bank.add(S.kustom().map(function (x) {
      var o = {}; for (var k in x) o[k] = x[k];
      o.teks = true;              /* isi dari pengguna selalu diperlakukan sebagai teks biasa */
      return o;
    }), "kustom");
  };
})(typeof window !== "undefined" ? window : globalThis);
