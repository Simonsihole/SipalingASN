/* SipalingASN — pembuat soal TIU verbal
   Analogi, silogisme, penalaran induktif, penalaran analitis.
   Bahan kata dan tema diambil dari data/tabel-tiu.js. */
(function (root) {
  "use strict";
  var BIL = { 4: "Empat", 5: "Lima", 6: "Enam", 7: "Tujuh" };
  var CPNS = root.CPNS, U = CPNS.U, T = CPNS.tabel;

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
  function kal(s) { return U.cap(s) + "."; }
  function premis(list) { return '<div class="premis">' + list.map(kal).join("<br>") + "</div>"; }

  /* ================= ANALOGI ================= */

  /* hubungan yang terlalu mirip tidak dipakai sebagai pengecoh satu sama lain */
  var MIRIP = {
    "profesi-tempat": ["pengemudi-kendaraan"],
    "pengemudi-kendaraan": ["profesi-tempat", "profesi-alat"],
    "profesi-alat": ["pengemudi-kendaraan"],
    "sinonim": ["tingkatan"], "tingkatan": ["sinonim"]
  };
  function isi(ket, a, b) { return ket.replace("{a}", a).replace("{b}", b); }
  function pasang(p) { return p[0] + " : " + p[1]; }
  function bersinggungan(p, q) { return p[0] === q[0] || p[0] === q[1] || p[1] === q[0] || p[1] === q[1]; }

  reg("analogi", "analogi-pasangan", "Analogi pasangan kata", 3, function (r) {
    return ulang(function () {
      var R = r.pick(T.analogi), dua = r.sample(R.pasangan, 2), stem = dua[0], benar = dua[1];
      if (bersinggungan(stem, benar)) return null;
      var salah = [];
      if (!R.simetris && r.bool(0.6)) {
        var cand = R.pasangan.filter(function (p) { return p !== stem && p !== benar && !bersinggungan(p, stem); });
        if (cand.length) { var t = r.pick(cand); salah.push(t[1] + " : " + t[0]); }
      }
      r.shuffle(T.analogi).forEach(function (x) {
        if (x === R || salah.length >= 4 || (MIRIP[R.rel] || []).indexOf(x.rel) >= 0) return;
        var p = r.pick(x.pasangan);
        if (!bersinggungan(p, stem) && !bersinggungan(p, benar)) salah.push(pasang(p));
      });
      return {
        q: 'Pasangan kata yang hubungannya paling sepadan dengan pasangan berikut adalah …<div class="kata">' + pasang(stem) + "</div>",
        opts: U.pilihan(r, pasang(benar), salah),
        exp: kal(isi(R.ket, stem[0], stem[1])) + " Hubungan yang sama terdapat pada " + pasang(benar) + ": " + isi(R.ket, benar[0], benar[1]) + ". Perhatikan juga urutannya, karena pasangan yang terbalik tidak sepadan."
      };
    });
  });

  reg("analogi", "analogi-kata", "Analogi melengkapi kata", 2, function (r) {
    return ulang(function () {
      var R = r.pick(T.analogi.filter(function (x) { return x.tunggal; }));
      var s = r.shuffle(R.pasangan), stem = s[0], target = s[1];
      var salah = s.slice(2).map(function (p) { return p[1]; });
      if (salah.length < 4) return null;
      return {
        q: 'Kata yang tepat untuk melengkapi analogi berikut adalah …<div class="kata">' + stem[0] + " : " + stem[1] + " = " + target[0] + " : …</div>",
        opts: U.pilihan(r, target[1], salah),
        exp: kal(isi(R.ket, stem[0], stem[1])) + " Dengan hubungan yang sama, " + isi(R.ket, target[0], target[1]) + "."
      };
    });
  });

  /* ================= SILOGISME ================= */

  reg("silogisme", "silogisme-kategori", "Silogisme kategoris", 3, function (r) {
    var t = r.pick(T.silogisme), N = r.pick(U.NAMA), f = r.int(0, 6);
    var S = t.S, A = t.A, B = t.B, nA = "tidak " + A, nB = "tidak " + B, P, benar, salah, exp;
    if (f === 0) {
      P = ["Semua " + S + " " + A, "Semua yang " + A + " " + B];
      benar = "Semua " + S + " " + B;
      salah = ["Semua yang " + B + " adalah " + S, "Sebagian " + S + " " + nB, "Semua yang " + nA + " " + nB, "Tidak ada " + S + " yang " + B, "Semua yang " + B + " " + A];
      exp = "Polanya: semua S adalah A dan semua A adalah B, maka semua S adalah B. Membalik arah pernyataan atau mengingkari premis tidak menghasilkan simpulan yang sah.";
    } else if (f === 1) {
      P = ["Semua " + S + " " + A, "Sebagian " + t.G + " adalah " + S];
      benar = "Sebagian " + t.G + " " + A;
      salah = ["Semua " + t.G + " " + A, "Sebagian " + t.G + " " + nA, "Semua yang " + A + " adalah " + t.G, "Tidak ada " + t.G + " yang " + A, "Semua " + t.G + " adalah " + S];
      exp = "Sebagian " + t.G + " adalah " + S + ", dan semua " + S + " " + A + ". Jadi bagian itu pasti " + A + ". Tentang " + t.G + " lainnya tidak ada keterangan, sehingga “semua” maupun “sebagian tidak” tidak dapat disimpulkan.";
    } else if (f === 2) {
      P = ["Semua " + S + " " + A, "Tidak ada " + t.X + " yang " + A];
      benar = "Tidak ada " + t.X + " yang merupakan " + S;
      salah = ["Sebagian " + t.X + " adalah " + S, "Semua " + S + " adalah " + t.X, "Sebagian " + t.X + " " + A, "Semua yang " + nA + " adalah " + t.X, "Sebagian " + S + " " + nA];
      exp = "Setiap " + S + " pasti " + A + ". Karena tidak ada " + t.X + " yang " + A + ", mustahil ada " + t.X + " yang merupakan " + S + ".";
    } else if (f === 3) {
      P = ["Semua " + S + " " + A, N + " adalah " + S];
      benar = N + " " + A;
      salah = [N + " " + nA, N + " belum tentu " + A, "Semua yang " + A + " adalah " + S, "Hanya " + N + " yang " + A, "Tidak dapat ditarik simpulan"];
      exp = N + " termasuk " + S + ", dan semua " + S + " " + A + ". Maka " + N + " pasti " + A + " (modus ponens).";
    } else if (f === 4) {
      P = ["Semua " + S + " " + A, N + " " + nA];
      benar = N + " bukan " + S;
      salah = [N + " adalah " + S, N + " adalah " + S + " yang " + nA, N + " mungkin saja " + S, "Sebagian " + S + " " + nA, "Tidak dapat ditarik simpulan"];
      exp = "Seandainya " + N + " adalah " + S + ", ia pasti " + A + ". Karena " + N + " " + nA + ", ia pasti bukan " + S + " (modus tollens).";
    } else if (f === 5) {
      P = ["Semua " + S + " " + A, N + " " + A];
      benar = N + " belum tentu " + S;
      salah = [N + " pasti " + S, N + " pasti bukan " + S, "Semua yang " + A + " adalah " + S, N + " " + nA, "Hanya " + S + " yang " + A];
      exp = "Premis menyatakan semua " + S + " " + A + ", bukan sebaliknya. Orang yang " + A + " bisa saja bukan " + S + ", sehingga status " + N + " belum dapat dipastikan.";
    } else {
      P = ["Semua " + S + " " + A, N + " bukan " + S];
      benar = "Belum dapat dipastikan apakah " + N + " " + A;
      salah = [N + " pasti " + nA, N + " pasti " + A, "Semua yang bukan " + S + " " + nA, "Hanya " + S + " yang " + A, N + " adalah " + S + " yang " + nA];
      exp = "Premis hanya berbicara tentang " + S + ". Untuk yang bukan " + S + " tidak ada keterangan, sehingga tidak dapat dipastikan apakah " + N + " " + A + " atau tidak.";
    }
    return { q: premis(P) + "Simpulan yang tepat adalah …", opts: U.pilihan(r, kal(benar), salah.map(kal)), exp: exp };
  });

  reg("silogisme", "silogisme-implikasi", "Silogisme hipotetis", 3, function (r) {
    var t = r.pick(T.implikasi), f = r.int(0, 5), P = null, tanya, benar, salah, exp;
    function jika(a, b) { return "Jika " + a + ", maka " + b; }
    if (f === 0) {
      P = [jika(t.p, t.q), jika(t.q, t.r)]; tanya = "Simpulan yang tepat adalah …";
      benar = jika(t.p, t.r);
      salah = [jika(t.r, t.p), jika(t.np, t.nr), jika(t.q, t.p), jika(t.p, t.nr), jika(t.r, t.q)];
      exp = "Silogisme hipotetis: jika p maka q, dan jika q maka r, sehingga jika p maka r. Membalik arah atau mengingkari bagian “jika” tidak sah.";
    } else if (f === 1) {
      P = [jika(t.p, t.q), "Ternyata " + t.nq]; tanya = "Simpulan yang tepat adalah …";
      benar = t.np;
      salah = [t.p, t.p + ", tetapi " + t.nq, "Belum dapat dipastikan apakah " + t.p, t.q, jika(t.nq, t.p)];
      exp = "Modus tollens: jika p maka q, dan ternyata q tidak terjadi, maka p pasti tidak terjadi. Jadi, " + t.np + ".";
    } else if (f === 2) {
      P = [jika(t.p, t.q), "Ternyata " + t.q]; tanya = "Simpulan yang tepat adalah …";
      benar = "Belum dapat dipastikan apakah " + t.p;
      salah = [t.p, t.np, jika(t.q, t.p), t.nq, jika(t.np, t.nq)];
      exp = "Dari “jika p maka q” tidak dapat dibalik menjadi “jika q maka p”. Keadaan “" + t.q + "” bisa terjadi karena sebab lain, sehingga belum dapat dipastikan apakah " + t.p + ".";
    } else if (f === 3) {
      P = [jika(t.p, t.q), jika(t.q, t.r), "Ternyata " + t.nr]; tanya = "Simpulan yang tepat adalah …";
      benar = t.np;
      salah = [t.p, t.q, t.p + ", tetapi " + t.nq, "Belum dapat dipastikan apakah " + t.p, jika(t.nr, t.p)];
      exp = "Dari dua premis pertama: jika p maka r. Karena r tidak terjadi (" + t.nr + "), p juga pasti tidak terjadi (modus tollens). Jadi, " + t.np + ".";
    } else if (f === 4) {
      tanya = "Pernyataan yang setara dengan “" + kal(jika(t.p, t.q)).slice(0, -1) + "” adalah …";
      benar = jika(t.nq, t.np);
      salah = [jika(t.q, t.p), jika(t.np, t.nq), t.p + " dan " + t.nq, jika(t.p, t.nq), jika(t.nq, t.p)];
      exp = "Implikasi “jika p maka q” setara dengan kontraposisinya, “jika tidak q maka tidak p”. Konvers (jika q maka p) dan invers (jika tidak p maka tidak q) tidak setara.";
    } else {
      tanya = "Ingkaran dari pernyataan “" + kal(jika(t.p, t.q)).slice(0, -1) + "” adalah …";
      benar = t.p + ", tetapi " + t.nq;
      salah = [jika(t.q, t.p), jika(t.np, t.nq), jika(t.nq, t.np), t.np + " dan " + t.q, jika(t.p, t.nq)];
      exp = "Ingkaran “jika p maka q” adalah “p dan tidak q”: syaratnya terjadi tetapi akibatnya tidak. Bentuk “jika … maka …” lain bukan ingkarannya.";
    }
    return { q: (P ? premis(P) : "") + tanya, opts: U.pilihan(r, kal(benar), salah.map(kal)), exp: exp };
  });

  reg("silogisme", "silogisme-ingkaran", "Ingkaran pernyataan berkuantor", 1.5, function (r) {
    var t = r.pick(T.silogisme), S = t.S, A = t.A, nA = "tidak " + A, stmt, benar, salah, exp;
    if (r.bool()) {
      stmt = "Semua " + S + " " + A; benar = "Ada " + S + " yang " + nA;
      salah = ["Semua " + S + " " + nA, "Tidak ada " + S + " yang " + A, "Ada " + S + " yang " + A, "Semua yang " + A + " adalah " + S, "Tidak ada " + S + " yang " + nA];
      exp = "Ingkaran “semua … ” adalah “ada … yang tidak …”. Cukup satu contoh penyangkal untuk menggugurkan pernyataan “semua”; tidak perlu “semua tidak”.";
    } else {
      stmt = "Ada " + S + " yang " + A; benar = "Semua " + S + " " + nA;
      salah = ["Ada " + S + " yang " + nA, "Semua " + S + " " + A, "Semua yang " + A + " adalah " + S, "Hanya sebagian " + S + " yang " + A, "Tidak semua " + S + " " + A];
      exp = "Ingkaran “ada … yang …” adalah “semua … tidak …” (atau “tidak ada … yang …”). Pernyataan “ada yang tidak” masih bisa benar bersamaan dengan pernyataan semula.";
    }
    return { q: "Ingkaran dari pernyataan “" + kal(stmt).slice(0, -1) + "” adalah …", opts: U.pilihan(r, kal(benar), salah.map(kal)), exp: exp };
  });

  /* ================= PENALARAN INDUKTIF ================= */

  reg("induktif", "induktif-simpulan", "Simpulan, penguat, dan pelemah", 3, function (r) {
    var t = r.pick(T.induktif), jenis = r.weighted([{ k: 0, bobot: 3 }, { k: 1, bobot: 2 }, { k: 2, bobot: 2 }]).k;
    var es = r.sample(t.entitas, r.int(3, 4));
    var amatan = '<div class="premis">' + t.latar + "<ul>" + es.map(function (e) { return "<li>" + t.amatan.replace("{e}", e) + "</li>"; }).join("") + "</ul></div>";
    if (jenis === 0) {
      return {
        q: amatan + "Simpulan yang paling tepat berdasarkan data tersebut adalah …",
        opts: U.pilihan(r, t.simpulan, t.salah),
        exp: "Beberapa kasus yang sejalan hanya mendukung simpulan berupa kecenderungan. Pilihan lain keliru karena menggeneralisasi secara mutlak (“semua”, “pasti”), menyebut sebab yang tidak ada dalam data, bertentangan dengan data, atau tidak relevan."
      };
    }
    var simp = "Dari data itu disimpulkan: <i>" + t.simpulan + "</i><br>";
    if (jenis === 1) {
      return {
        q: amatan + simp + "Pernyataan yang paling memperkuat simpulan tersebut adalah …",
        opts: U.pilihan(r, t.kuat, [t.lemah].concat(r.sample(t.netral, 3))),
        exp: "Simpulan induktif makin kuat bila kasus baru menunjukkan pola yang sama. Pernyataan tentang sebab lain justru melemahkan, sedangkan keterangan teknis lainnya tidak berkaitan dengan hubungan yang disimpulkan."
      };
    }
    return {
      q: amatan + simp + "Pernyataan yang paling memperlemah simpulan tersebut adalah …",
      opts: U.pilihan(r, t.lemah, [t.kuat].concat(r.sample(t.netral, 3))),
      exp: "Simpulan melemah bila ada penjelasan lain yang sama masuk akalnya untuk hasil yang diamati. Kasus tambahan yang sejalan justru memperkuat, sedangkan keterangan teknis lainnya tidak berpengaruh."
    };
  });

  reg("induktif", "induktif-pola", "Menemukan aturan dari contoh", 2.5, function (r) {
    return ulang(function () {
      var j = r.int(0, 4), a = r.int(2, 6), b = r.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7, 9]), f, ket, lain;
      if (j === 0) { f = function (x) { return a * x + b; }; ket = "keluaran = " + a + " × masukan " + (b < 0 ? "− " : "+ ") + Math.abs(b); lain = function (x) { return a * (x + b); }; }
      else if (j === 1) { f = function (x) { return x * x + b; }; ket = "keluaran = masukan² " + (b < 0 ? "− " : "+ ") + Math.abs(b); lain = function (x) { return 2 * x + b; }; }
      else if (j === 2) { f = function (x) { return x * (x + 1); }; ket = "keluaran = masukan × (masukan + 1)"; lain = function (x) { return x * x; }; }
      else if (j === 3) { f = function (x) { return a * (x + Math.abs(b)); }; ket = "keluaran = " + a + " × (masukan + " + Math.abs(b) + ")"; lain = function (x) { return a * x + Math.abs(b); }; }
      else { f = function (x) { return x * x - x; }; ket = "keluaran = masukan² − masukan"; lain = function (x) { return x * x; }; }
      var xs = r.sample([2, 3, 4, 5, 6, 7, 8, 9], 4).sort(function (p, q) { return p - q; });
      var x = r.pick([10, 11, 12, 15, 20].concat([2, 3, 4, 5, 6, 7, 8, 9].filter(function (v) { return xs.indexOf(v) < 0; })));
      var ans = f(x);
      if (xs.some(function (v) { return f(v) <= 0; })) return null;
      var tbl = '<table class="tabel-mini"><tr><th>Masukan</th>' + xs.map(function (v) { return "<td>" + v + "</td>"; }).join("") + "</tr><tr><th>Keluaran</th>" + xs.map(function (v) { return "<td>" + U.num(f(v)) + "</td>"; }).join("") + "</tr></table>";
      return {
        q: "Sebuah mesin mengubah bilangan masukan menjadi bilangan keluaran dengan aturan yang selalu sama." + tbl + "Jika masukannya " + x + ", keluarannya adalah …",
        opts: U.pilihanAngka(r, ans, { salah: [lain(x), ans + a, ans - a, ans + 1, ans - 1, f(x + 1), f(x - 1)], bulat: true, langkah: 1 }),
        exp: "Dari keempat contoh, aturan yang cocok untuk semuanya adalah " + ket + ". Untuk masukan " + x + " diperoleh " + U.num(ans) + "."
      };
    });
  });

  /* ================= PENALARAN ANALITIS ================= */

  var PERM = {};
  function semuaPermutasi(k) {
    if (PERM[k]) return PERM[k];
    var out = [];
    (function rec(arr, sisa) {
      if (!sisa.length) { out.push(arr); return; }
      for (var i = 0; i < sisa.length; i++) rec(arr.concat([sisa[i]]), sisa.slice(0, i).concat(sisa.slice(i + 1)));
    })([], Array.from({ length: k }, function (_, i) { return i; }));
    /* simpan sebagai pos[orang] = urutan */
    PERM[k] = out.map(function (order) { var pos = []; order.forEach(function (p, i) { pos[p] = i; }); return pos; });
    return PERM[k];
  }
  function lolos(c, pos) {
    var d = pos[c.y] - pos[c.x];
    switch (c.t) {
      case "sblm": return d > 0;
      case "tepat": return d === 1;
      case "sela": return Math.abs(d) === 2;
      case "jauh": return Math.abs(d) !== 1;
      case "pos": return pos[c.x] === c.k;
      case "bukan": return pos[c.x] !== c.k;
    }
    return false;
  }

  var HARI = U.HARI;
  var SKIN = [
    {
      awal: function (ns) { return BIL[ns.length] + " orang, yaitu " + U.daftar(ns) + ", mengantre di loket pelayanan. Urutan ke-1 adalah yang paling depan."; },
      sblm: "{x} mengantre lebih depan daripada {y}", tepat: "{x} berdiri tepat di depan {y}",
      pos: "{x} berada di urutan ke-{k}", bukan: "{x} tidak berada di urutan {u}",
      sela: "Ada tepat satu orang di antara {x} dan {y}", jauh: "{x} dan {y} tidak berdiri berurutan",
      siapa: "Orang yang berada di urutan ke-{k} adalah …", mana: "{x} berada di urutan ke- …",
      label: function (k) { return String(k + 1); }, ujung: ["paling depan", "paling belakang"]
    },
    {
      hari: true,
      awal: function (ns) { return "Lima pegawai, yaitu " + U.daftar(ns) + ", masing-masing mendapat satu hari piket dari Senin sampai Jumat. Tidak ada dua pegawai yang piket pada hari yang sama."; },
      sblm: "{x} piket lebih awal daripada {y}", tepat: "{x} piket tepat sehari sebelum {y}",
      pos: "{x} piket pada hari {k}", bukan: "{x} tidak piket pada hari {u}",
      sela: "Jadwal piket {x} dan {y} berselang tepat satu hari", jauh: "{x} dan {y} tidak piket pada hari yang berurutan",
      siapa: "Pegawai yang piket pada hari {k} adalah …", mana: "{x} piket pada hari …",
      label: function (k) { return HARI[k]; }, ujung: ["Senin", "Jumat"]
    },
    {
      awal: function (ns) { return BIL[ns.length] + " peserta rapat, yaitu " + U.daftar(ns) + ", akan memaparkan laporan secara bergiliran, satu orang setiap giliran."; },
      sblm: "{x} tampil lebih dahulu daripada {y}", tepat: "{x} tampil tepat sebelum {y}",
      pos: "{x} tampil pada giliran ke-{k}", bukan: "{x} tidak tampil pada giliran {u}",
      sela: "Ada tepat satu pemapar di antara giliran {x} dan {y}", jauh: "{x} dan {y} tidak tampil berurutan",
      siapa: "Peserta yang tampil pada giliran ke-{k} adalah …", mana: "{x} tampil pada giliran ke- …",
      label: function (k) { return String(k + 1); }, ujung: ["pertama", "terakhir"]
    },
    {
      awal: function (ns) { return BIL[ns.length] + " peserta ujian, yaitu " + U.daftar(ns) + ", memperoleh nilai yang semuanya berbeda. Peringkat 1 adalah nilai tertinggi."; },
      sblm: "Nilai {x} lebih tinggi daripada nilai {y}", tepat: "Peringkat {x} tepat satu tingkat di atas {y}",
      pos: "{x} menempati peringkat {k}", bukan: "{x} tidak menempati peringkat {u}",
      sela: "Ada tepat satu peserta yang peringkatnya di antara {x} dan {y}", jauh: "Peringkat {x} dan {y} tidak berurutan",
      siapa: "Peserta yang menempati peringkat {k} adalah …", mana: "{x} menempati peringkat …",
      label: function (k) { return String(k + 1); }, ujung: ["pertama", "terakhir"]
    }
  ];
  function teksSyarat(skin, c, nm, k) {
    return skin[c.t].replace("{x}", nm[c.x]).replace("{y}", nm[c.y])
      .replace("{k}", c.k == null ? "" : skin.label(c.k)).replace("{u}", c.k === 0 ? skin.ujung[0] : skin.ujung[1]);
  }

  reg("analitis", "analitis-urutan", "Urutan dan penjadwalan", 4, function (r) {
    return ulang(function () {
      var skin = r.pick(SKIN), k = skin.hari ? 5 : r.pick([5, 5, 6]);
      var nm = r.sample(U.NAMA, k).sort();
      var hidden = r.shuffle(nm.map(function (_, i) { return i; })), pos = [], i, j;
      hidden.forEach(function (p, idx) { pos[p] = idx; });
      var pool = [];
      for (i = 0; i < k; i++) for (j = 0; j < k; j++) {
        if (pos[i] >= pos[j]) continue;
        var d = pos[j] - pos[i];
        if (d === 1) pool.push({ t: "tepat", x: i, y: j, w: 2 });
        pool.push({ t: "sblm", x: i, y: j, w: d === 1 ? 1 : 3 });
        var a = r.bool() ? i : j, b = a === i ? j : i;
        if (d === 2) pool.push({ t: "sela", x: a, y: b, w: 2.2 });
        if (d >= 2) pool.push({ t: "jauh", x: a, y: b, w: 1.2 });
      }
      for (i = 0; i < k; i++) {
        pool.push({ t: "pos", x: i, k: pos[i], w: 0.7 });
        if (pos[i] !== 0) pool.push({ t: "bukan", x: i, k: 0, w: 1 });
        if (pos[i] !== k - 1) pool.push({ t: "bukan", x: i, k: k - 1, w: 1 });
      }
      var cands = semuaPermutasi(k), syarat = [], adaPos = false;
      while (cands.length > 1 && pool.length && syarat.length < 9) {
        var c = r.weighted(pool, function (it) { return it.w; });
        pool.splice(pool.indexOf(c), 1);
        if (c.t === "pos" && adaPos) continue;
        var next = cands.filter(function (p) { return lolos(c, p); });
        if (next.length === cands.length) continue;
        cands = next; syarat.push(c); if (c.t === "pos") adaPos = true;
      }
      if (cands.length !== 1) return null;
      /* buang keterangan yang berlebih */
      r.shuffle(syarat.slice()).forEach(function (c) {
        var tanpa = syarat.filter(function (s) { return s !== c; });
        var sisa = semuaPermutasi(k).filter(function (p) { return tanpa.every(function (s) { return lolos(s, p); }); });
        if (sisa.length === 1) syarat = tanpa;
      });
      if (syarat.length < 3 || syarat.length > 6) return null;

      var daftar = '<ol class="syarat">' + syarat.map(function (c) { return "<li>" + kal(teksSyarat(skin, c, nm)) + "</li>"; }).join("") + "</ol>";
      var urut = hidden.map(function (p) { return nm[p]; });
      var exp = "Hanya satu susunan yang memenuhi semua keterangan: " + urut.map(function (x, idx) { return (skin.hari ? HARI[idx] : "(" + (idx + 1) + ")") + " " + x; }).join(", ") + ". Susun dari keterangan yang paling mengikat (“tepat”, posisi pasti), lalu uji keterangan lainnya.";
      var jenis = r.int(0, 2), q, opts;
      var dipakai = {};
      syarat.forEach(function (c) { if (c.t === "pos") dipakai[c.x] = 1; });
      if (jenis === 0) {
        var ps = r.shuffle(hidden.map(function (_, idx) { return idx; })).filter(function (idx) { return !dipakai[hidden[idx]]; })[0];
        var pilih = nm.slice();
        if (k > 5) { pilih = r.shuffle(nm.filter(function (x) { return x !== urut[ps]; })).slice(0, 4).concat([urut[ps]]).sort(); }
        q = skin.siapa.replace("{k}", skin.label(ps));
        opts = pilih.map(function (x) { return { t: x, s: x === urut[ps] ? 5 : 0 }; });
      } else if (jenis === 1) {
        var org = r.shuffle(nm.map(function (_, idx) { return idx; })).filter(function (idx) { return !dipakai[idx]; })[0];
        var semua = nm.map(function (_, idx) { return idx; });
        if (k > 5) { semua = r.shuffle(semua.filter(function (v) { return v !== pos[org]; })).slice(0, 4).concat([pos[org]]).sort(function (p, q2) { return p - q2; }); }
        q = skin.mana.replace("{x}", nm[org]);
        opts = semua.map(function (v) { return { t: skin.label(v), s: v === pos[org] ? 5 : 0 }; });
      } else {
        /* pernyataan yang pasti benar: satu benar, empat salah, tidak mengulang keterangan */
        var benarS = [], salahS = [];
        for (i = 0; i < k; i++) for (j = 0; j < k; j++) {
          if (i === j) continue;
          var ada = syarat.some(function (s) { return (s.t === "tepat" || s.t === "sblm") && s.x === i && s.y === j; });
          var st = { t: "tepat", x: i, y: j };
          if (lolos(st, pos)) { if (!ada) benarS.push(teksSyarat(skin, st, nm)); } else salahS.push(teksSyarat(skin, st, nm));
        }
        for (i = 0; i < k; i++) for (j = 0; j < k; j++) {
          var sp = { t: "pos", x: i, k: j };
          if (lolos(sp, pos)) { if (!dipakai[i]) benarS.push(teksSyarat(skin, sp, nm)); } else salahS.push(teksSyarat(skin, sp, nm));
        }
        if (!benarS.length) return null;
        q = "Pernyataan berikut yang pasti benar adalah …";
        opts = U.pilihan(r, kal(r.pick(benarS)), r.sample(salahS, 6).map(kal));
      }
      return { q: "<p>" + skin.awal(nm) + " Diketahui:</p>" + daftar + q, opts: opts, exp: exp };
    }, 800);
  });

  reg("analitis", "analitis-tim", "Pemilihan anggota tim", 2.5, function (r) {
    return ulang(function () {
      var nm = r.sample(U.NAMA, 6).sort(), idx = [0, 1, 2, 3, 4, 5], sub = [], i, j, m;
      for (i = 0; i < 6; i++) for (j = i + 1; j < 6; j++) for (m = j + 1; m < 6; m++) sub.push([i, j, m]);
      var TIPE = {
        pisah: { teks: "{x} dan {y} tidak boleh berada dalam tim yang sama", ok: function (s, x, y) { return !(s[x] && s[y]); } },
        ikut: { teks: "Jika {x} terpilih, {y} juga harus terpilih", ok: function (s, x, y) { return !s[x] || s[y]; } },
        salahsatu: { teks: "Setidaknya satu di antara {x} dan {y} harus terpilih", ok: function (s, x, y) { return s[x] || s[y]; } },
        tepatsatu: { teks: "Tepat satu di antara {x} dan {y} harus terpilih", ok: function (s, x, y) { return !!s[x] !== !!s[y]; } }
      };
      var jml = r.int(3, 4), aturan = [], pakai = {};
      while (aturan.length < jml) {
        var pr = r.sample(idx, 2), key = Math.min(pr[0], pr[1]) + "-" + Math.max(pr[0], pr[1]);
        if (pakai[key]) continue;
        pakai[key] = 1;
        aturan.push({ t: r.pick(["pisah", "ikut", "ikut", "salahsatu", "tepatsatu"]), x: pr[0], y: pr[1] });
      }
      function himp(s) { var o = {}; s.forEach(function (v) { o[v] = 1; }); return o; }
      function langgar(s) {
        var h = himp(s), out = [];
        aturan.forEach(function (a, n) { if (!TIPE[a.t].ok(h, a.x, a.y)) out.push(n + 1); });
        return out;
      }
      var sah = sub.filter(function (s) { return !langgar(s).length; });
      var gugur = sub.filter(function (s) { return langgar(s).length; });
      if (sah.length < 1 || sah.length > 5 || gugur.length < 4) return null;
      function tim(s) { return U.daftar(s.map(function (v) { return nm[v]; })); }
      var daftar = '<ol class="syarat">' + aturan.map(function (a) { return "<li>" + kal(TIPE[a.t].teks.replace("{x}", nm[a.x]).replace("{y}", nm[a.y])) + "</li>"; }).join("") + "</ol>";
      var awal = "<p>Dari enam pegawai, yaitu " + U.daftar(nm) + ", akan dipilih tiga orang sebagai " + r.pick(["tim pengadaan", "panitia seleksi", "tim monitoring lapangan", "delegasi rapat koordinasi", "tim penyusun laporan"]) + ". Ketentuannya:</p>" + daftar;

      if (r.bool(0.6)) {
        var benar = r.pick(sah);
        var urutGugur = r.shuffle(gugur).sort(function (p, q) { return langgar(p).length - langgar(q).length; }).slice(0, 4);
        return {
          q: awal + "Susunan tim yang memenuhi semua ketentuan adalah …",
          opts: U.pilihan(r, tim(benar), urutGugur.map(tim)),
          exp: "Tim " + tim(benar) + " memenuhi semua ketentuan. Pilihan lain gugur: " + urutGugur.map(function (s) { return tim(s) + " melanggar ketentuan " + langgar(s).join(" dan "); }).join("; ") + "."
        };
      }
      /* jika X terpilih, siapa yang pasti ikut / pasti tidak ikut */
      var x = r.pick(idx), denganX = sah.filter(function (s) { return s.indexOf(x) >= 0; });
      if (denganX.length < 2) return null;
      var lainnya = idx.filter(function (v) { return v !== x; });
      var selalu = lainnya.filter(function (v) { return denganX.every(function (s) { return s.indexOf(v) >= 0; }); });
      var takPernah = lainnya.filter(function (v) { return denganX.every(function (s) { return s.indexOf(v) < 0; }); });
      var mode = selalu.length === 1 && takPernah.length === 1 ? r.pick(["ikut", "tidak"]) : selalu.length === 1 ? "ikut" : takPernah.length === 1 ? "tidak" : null;
      if (!mode) return null;
      var jawab = mode === "ikut" ? selalu[0] : takPernah[0];
      return {
        q: awal + "Jika " + nm[x] + " terpilih, pegawai yang pasti " + (mode === "ikut" ? "ikut terpilih" : "tidak terpilih") + " adalah …",
        opts: lainnya.map(function (v) { return { t: nm[v], s: v === jawab ? 5 : 0 }; }),
        exp: "Tim yang memuat " + nm[x] + " dan memenuhi semua ketentuan: " + denganX.map(function (s) { return "(" + tim(s) + ")"; }).join(", ") + ". Pada semua kemungkinan itu " + nm[jawab] + (mode === "ikut" ? " selalu ikut terpilih." : " tidak pernah terpilih.")
      };
    }, 800);
  });

  /* alat bantu yang dipakai ulang oleh js/gen-verbal-2.js */
  CPNS.alat = CPNS.alat || {};
  CPNS.alat.verbal = { ulang: ulang, kal: kal, premis: premis, semuaPermutasi: semuaPermutasi };
})(typeof window !== "undefined" ? window : globalThis);
