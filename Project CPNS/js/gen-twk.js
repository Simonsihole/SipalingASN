/* SipalingASN — pembuat soal TWK dari tabel fakta (data/tabel-twk.js)
   Soal pencocokan: pasal ↔ isi, peristiwa ↔ tanggal, peran ↔ tokoh,
   wewenang ↔ lembaga, hierarki peraturan, sikap ↔ sila, kata baku. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U, T = CPNS.tabel;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TWK", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  /* urutkan pilihan mengikuti urutan di sebuah daftar acuan */
  function urutkan(opts, acuan) {
    return opts.slice().sort(function (a, b) { return acuan.indexOf(a.t) - acuan.indexOf(b.t); });
  }
  function kutip(s) { return "“" + s + "”"; }

  reg("pilar", "twk-pasal", "Pasal UUD NRI Tahun 1945", 3, function (r) {
    var s = r.sample(T.pasal, 5), b = s[0];
    var dasar = b[0] + " UUD NRI Tahun 1945 berbunyi: " + U.cap(b[1]) + ".";
    if (r.bool()) {
      return {
        q: "Ketentuan bahwa " + b[1] + " tercantum dalam UUD NRI Tahun 1945 …",
        opts: urutkan(U.pilihan(r, b[0], s.slice(1).map(function (x) { return x[0]; })), T.pasal.map(function (x) { return x[0]; })),
        exp: dasar
      };
    }
    return {
      q: b[0] + " UUD NRI Tahun 1945 mengatur bahwa …",
      opts: U.pilihan(r, U.cap(b[1]), s.slice(1).map(function (x) { return U.cap(x[1]); })),
      exp: dasar
    };
  });

  reg("pilar", "twk-lembaga", "Wewenang lembaga negara", 2, function (r) {
    var b = r.pick(T.lembaga);
    var lain = r.sample(T.daftarLembaga.filter(function (x) { return x !== b[1]; }), 4);
    return {
      q: "Menurut UUD NRI Tahun 1945, lembaga negara yang berwenang " + b[0] + " adalah …",
      opts: urutkan(U.pilihan(r, b[1], lain), T.daftarLembaga),
      exp: "Wewenang " + b[0] + " dimiliki oleh " + b[1] + "."
    };
  });

  reg("pilar", "twk-hierarki", "Hierarki peraturan perundang-undangan", 1.2, function (r) {
    var H = T.hierarki, bawah = r.bool(), i = bawah ? r.int(0, H.length - 2) : r.int(1, H.length - 1);
    var jawab = H[bawah ? i + 1 : i - 1];
    var lain = r.sample(H.filter(function (x) { return x !== jawab && x !== H[i]; }), 4);
    return {
      q: "Dalam hierarki peraturan perundang-undangan di Indonesia, jenis peraturan yang kedudukannya tepat satu tingkat di " + (bawah ? "bawah" : "atas") + " " + H[i] + " adalah …",
      opts: urutkan(U.pilihan(r, jawab, lain), H),
      exp: "Urutan dari yang tertinggi: " + H.map(function (x, n) { return "(" + (n + 1) + ") " + x; }).join("; ") + "."
    };
  });

  reg("pilar", "twk-sila", "Pengamalan dan lambang sila Pancasila", 2.5, function (r) {
    var S = T.sila, k = r.int(0, 4), jenis = r.int(0, 3);
    var bunyi = S.map(function (x) { return x.bunyi; });
    if (jenis === 0) {
      var c = r.pick(S[k].contoh);
      return {
        q: "Sikap " + kutip(c) + " paling tepat digolongkan sebagai pengamalan sila …",
        opts: bunyi.map(function (b, n) { return { t: b, s: n === k ? 5 : 0 }; }),
        exp: "Sikap tersebut termasuk butir pengamalan sila ke-" + (k + 1) + ", " + S[k].bunyi + "."
      };
    }
    if (jenis === 1) {
      var benar = U.cap(r.pick(S[k].contoh));
      var salah = S.filter(function (_, n) { return n !== k; }).map(function (x) { return U.cap(r.pick(x.contoh)); });
      return {
        q: "Sikap yang paling mencerminkan pengamalan sila ke-" + (k + 1) + " Pancasila, " + kutip(S[k].bunyi) + ", adalah …",
        opts: U.pilihan(r, benar, salah),
        exp: benar + " adalah butir pengamalan sila ke-" + (k + 1) + ". Pilihan lain merupakan pengamalan sila yang berbeda."
      };
    }
    if (jenis === 2) {
      return {
        q: "Pada perisai Garuda Pancasila, sila " + kutip(S[k].bunyi) + " dilambangkan dengan …",
        opts: U.pilihan(r, U.cap(S[k].lambang), S.filter(function (_, n) { return n !== k; }).map(function (x) { return U.cap(x.lambang); })),
        exp: "Sila ke-" + (k + 1) + " dilambangkan dengan " + S[k].lambang + ". Urutannya: bintang, rantai, pohon beringin, kepala banteng, serta padi dan kapas."
      };
    }
    return {
      q: "Lambang " + S[k].lambang + " pada perisai Garuda Pancasila melambangkan sila …",
      opts: bunyi.map(function (b, n) { return { t: b, s: n === k ? 5 : 0 }; }),
      exp: U.cap(S[k].lambang) + " adalah lambang sila ke-" + (k + 1) + ", " + S[k].bunyi + "."
    };
  });

  reg("nasionalisme", "twk-sejarah", "Tonggak sejarah perjuangan bangsa", 2, function (r) {
    var s = r.sample(T.sejarah, 5), b = s[0];
    var tgl = T.sejarah.map(function (x) { return x[1]; });
    if (r.bool()) {
      return {
        q: U.cap(b[0]) + " pada tanggal …",
        opts: urutkan(U.pilihan(r, b[1], s.slice(1).map(function (x) { return x[1]; })), tgl),
        exp: U.cap(b[0]) + " pada " + b[1] + "."
      };
    }
    return {
      q: "Peristiwa yang terjadi pada tanggal " + b[1] + " adalah …",
      opts: U.pilihan(r, U.cap(b[0]), s.slice(1).map(function (x) { return U.cap(x[0]); })),
      exp: "Pada " + b[1] + ", " + b[0] + "."
    };
  });

  reg("nasionalisme", "twk-tokoh", "Tokoh dan perannya", 1.5, function (r) {
    var b = r.pick(T.tokoh), nama = [];
    T.tokoh.forEach(function (x) { if (x[1] !== b[1] && nama.indexOf(x[1]) < 0) nama.push(x[1]); });
    return {
      q: b[0] + " …",
      opts: U.pilihan(r, b[1], r.sample(nama, 4)),
      exp: b[0] + " " + b[1] + "."
    };
  });

  reg("bahasa", "twk-baku", "Kata baku dan tidak baku", 3, function (r) {
    var s = r.sample(T.baku, 5), b = s[0], lain = s.slice(1);
    var daftar = s.map(function (x) { return "<i>" + x[0] + "</i> (bukan <i>" + x[1] + "</i>)"; }).join(", ");
    if (r.bool()) {
      return {
        q: "Kata berikut yang penulisannya <b>baku</b> adalah …",
        opts: U.pilihan(r, b[0], lain.map(function (x) { return x[1]; })),
        exp: "Bentuk baku menurut KBBI: " + daftar + "."
      };
    }
    return {
      q: "Kata berikut yang penulisannya <b>tidak baku</b> adalah …",
      opts: U.pilihan(r, b[1], lain.map(function (x) { return x[0]; })),
      exp: "Bentuk baku menurut KBBI: " + daftar + "."
    };
  });
})(typeof window !== "undefined" ? window : globalThis);
