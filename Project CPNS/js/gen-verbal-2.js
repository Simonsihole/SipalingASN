/* SipalingASN — pembuat soal TIU verbal, bagian 2
   Silogisme majemuk dan berantai, penalaran induktif (tren, sandi, prakiraan),
   serta penalaran analitis (syarat, pemasangan, arah, kekerabatan, meja bundar, jujur-bohong).
   Setiap teka-teki disusun lalu diperiksa dengan pencacahan agar jawabannya tunggal. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U, T = CPNS.tabel, n = U.num, A = CPNS.alat.verbal;
  var ulang = A.ulang, kal = A.kal, premis = A.premis, semuaPermutasi = A.semuaPermutasi, tabel = CPNS.alat.tabel;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TIU", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  function jika(a, b) { return "Jika " + a + ", maka " + b; }
  function syarat(list) { return '<ul class="syarat">' + list.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul>"; }

  /* ================= SILOGISME ================= */

  reg("silogisme", "silogisme-majemuk", "Pernyataan majemuk: atau, dan", 3, function (r) {
    var f = r.int(0, 6), d = r.pick(T.disjungsi), t = r.pick(T.implikasi), P = null, tanya = "Simpulan yang tepat adalah …", benar, salah, exp;
    if (f === 0) {
      P = [d.a + " atau " + d.b, "Ternyata " + d.na];
      benar = d.b;
      salah = [d.nb, d.a, d.na + " dan " + d.nb, "Belum dapat dipastikan apakah " + d.b, d.a + " dan " + d.b];
      exp = "Silogisme disjungtif: dari “p atau q” dan “tidak p” pasti diperoleh q. Jadi, " + d.b + ".";
    } else if (f === 1) {
      P = [d.a + " atau " + d.b, jika(d.b, d.c), "Ternyata " + d.na];
      benar = d.c;
      salah = [d.nc, d.nb, d.a, "Belum dapat dipastikan apakah " + d.c, d.na + " dan " + d.nc];
      exp = "Karena " + d.na + ", dari premis pertama pasti " + d.b + ". Dengan premis kedua (modus ponens) diperoleh: " + d.c + ".";
    } else if (f === 2) {
      P = [d.a + " atau " + d.b, jika(d.b, d.c), "Ternyata " + d.nc];
      benar = d.a;
      salah = [d.b, d.na, d.na + " dan " + d.nb, "Belum dapat dipastikan apakah " + d.a, d.b + ", tetapi " + d.nc];
      exp = "Karena " + d.nc + ", dari premis kedua pasti " + d.nb + " (modus tollens). Dari premis pertama, bila bukan yang kedua, pasti yang pertama: " + d.a + ".";
    } else if (f === 3) {
      tanya = "Ingkaran dari pernyataan “" + U.cap(t.p) + " dan " + t.q + "” adalah …";
      benar = t.np + " atau " + t.nq;
      salah = [t.np + " dan " + t.nq, t.p + " atau " + t.q, jika(t.p, t.q), t.np + " dan " + t.q, jika(t.np, t.nq), t.p + " dan " + t.nq];
      exp = "Hukum De Morgan: ingkaran “p dan q” adalah “tidak p atau tidak q”. Cukup salah satu bagian tidak terpenuhi untuk menggugurkan pernyataan “dan”.";
    } else if (f === 4) {
      tanya = "Ingkaran dari pernyataan “" + U.cap(d.a) + " atau " + d.b + "” adalah …";
      benar = d.na + " dan " + d.nb;
      salah = [d.na + " atau " + d.nb, d.a + " dan " + d.b, jika(d.na, d.b), d.na + ", tetapi " + d.b, d.a + ", tetapi " + d.nb];
      exp = "Hukum De Morgan: ingkaran “p atau q” adalah “tidak p dan tidak q”. Pernyataan “atau” baru gugur bila kedua bagiannya tidak terjadi.";
    } else if (f === 5) {
      P = [jika(t.p, t.q + " dan " + t.r), "Ternyata " + t.nr];
      benar = t.np;
      salah = [t.p, t.nq, t.q, "Belum dapat dipastikan apakah " + t.p, t.p + ", tetapi " + t.nr];
      exp = "Akibatnya berbentuk “q dan r”. Karena " + t.nr + ", bagian “q dan r” tidak terpenuhi, sehingga syaratnya pasti tidak terjadi (modus tollens): " + t.np + ". Tentang q sendiri tidak ada kepastian.";
    } else {
      P = [jika(t.p + " atau " + t.q, t.r), "Ternyata " + t.nr];
      benar = t.np + " dan " + t.nq;
      salah = [t.p + " dan " + t.q, t.p + ", tetapi " + t.nq, t.np + ", tetapi " + t.q, "Belum dapat dipastikan apakah " + t.p, t.p + " atau " + t.q];
      exp = "Karena " + t.nr + ", syarat “p atau q” pasti tidak terpenuhi (modus tollens). Ingkaran “p atau q” adalah “tidak p dan tidak q”, sehingga " + t.np + " dan " + t.nq + ".";
    }
    return { q: (P ? premis(P) : "") + tanya, opts: U.pilihan(r, kal(benar), salah.map(kal)), exp: exp };
  });

  reg("silogisme", "silogisme-rantai", "Silogisme tiga premis", 2.5, function (r) {
    var t = r.pick(T.silogisme), N = r.pick(U.NAMA), f = r.int(0, 4), S = t.S, Aa = t.A, B = t.B, nB = "tidak " + B, nA = "tidak " + Aa;
    var P = ["Semua " + S + " " + Aa, "Semua yang " + Aa + " " + B], benar, salah, exp;
    var rantai = "Dari dua premis pertama: semua " + S + " " + B + ". ";
    if (f === 0) {
      P.push(N + " adalah " + S);
      benar = N + " " + B;
      salah = [N + " " + nB, N + " belum tentu " + B, "Semua yang " + B + " adalah " + S, N + " " + Aa + ", tetapi " + nB, "Tidak dapat ditarik simpulan"];
      exp = rantai + N + " termasuk " + S + ", sehingga " + N + " pasti " + B + ".";
    } else if (f === 1) {
      P.push(N + " " + nB);
      benar = N + " bukan " + S;
      salah = [N + " adalah " + S, N + " " + Aa, N + " belum tentu " + S, N + " adalah " + S + " yang " + nB, "Tidak dapat ditarik simpulan"];
      exp = rantai + "Seandainya " + N + " adalah " + S + ", ia pasti " + B + ". Karena " + N + " " + nB + ", ia pasti bukan " + S + ".";
    } else if (f === 2) {
      P.push("Sebagian " + t.G + " adalah " + S);
      benar = "Sebagian " + t.G + " " + B;
      salah = ["Semua " + t.G + " " + B, "Sebagian " + t.G + " " + nB, "Semua yang " + B + " adalah " + t.G, "Tidak ada " + t.G + " yang " + B, "Semua " + t.G + " adalah " + S];
      exp = rantai + "Sebagian " + t.G + " adalah " + S + ", sehingga bagian itu pasti " + B + ". Tentang " + t.G + " lainnya tidak ada keterangan.";
    } else if (f === 3) {
      P.push("Tidak ada " + t.X + " yang " + B);
      benar = "Tidak ada " + t.X + " yang merupakan " + S;
      salah = ["Sebagian " + t.X + " adalah " + S, "Sebagian " + t.X + " " + Aa, "Semua " + S + " adalah " + t.X, "Semua yang " + nB + " adalah " + t.X, "Sebagian " + S + " " + nB];
      exp = rantai + "Karena tidak ada " + t.X + " yang " + B + ", mustahil ada " + t.X + " yang merupakan " + S + ".";
    } else {
      P.push(N + " " + B);
      benar = N + " belum tentu " + S;
      salah = [N + " pasti " + S, N + " pasti bukan " + S, N + " pasti " + Aa, "Semua yang " + B + " adalah " + S, N + " " + nA];
      exp = "Premis hanya menyatakan arah dari " + S + " ke “" + B + "”, bukan sebaliknya. Orang yang " + B + " bisa saja bukan " + S + " dan bisa saja " + nA + ", sehingga status " + N + " belum dapat dipastikan.";
    }
    return { q: premis(P) + "Simpulan yang tepat adalah …", opts: U.pilihan(r, kal(benar), salah.map(kal)), exp: exp };
  });

  /* ================= PENALARAN INDUKTIF ================= */

  var TREN = [
    { apa: "jumlah permohonan izin daring", unit: "Bulan", naik: true },
    { apa: "jumlah pengunjung perpustakaan daerah", unit: "Bulan", naik: true },
    { apa: "jumlah pengaduan warga yang belum ditangani", unit: "Bulan", naik: false },
    { apa: "produksi padi sebuah kelompok tani (dalam kuintal)", unit: "Musim tanam", naik: true },
    { apa: "jumlah kendaraan yang melanggar batas kecepatan", unit: "Pekan", naik: false },
    { apa: "jumlah peserta kelas daring", unit: "Angkatan", naik: true },
    { apa: "jumlah berkas yang menunggak verifikasi", unit: "Pekan", naik: false }
  ];
  reg("induktif", "induktif-tren", "Memperkirakan dari kecenderungan data", 2.5, function (r) {
    return ulang(function () {
      var s = r.pick(TREN), i, data = [], ket, ans, salah, kepala, baris;
      if (r.bool(0.65)) {
        var d = r.pick([10, 15, 20, 25, 30, 40, 50]), lebar = Math.max(1, Math.round(d * 0.2));
        var a = s.naik ? 10 * r.int(8, 40) : 10 * r.int(40, 80) + 5 * d, tanda = s.naik ? 1 : -1, geser = [];
        for (i = 0; i < 5; i++) geser.push(i === 0 || i === 4 ? r.int(-1, 1) : r.int(-lebar, lebar));
        for (i = 0; i < 5; i++) data.push(a + tanda * i * d + geser[i]);
        ans = a + tanda * 5 * d;
        if (ans <= 4 * d) return null;
        var sel = []; for (i = 1; i < 5; i++) sel.push(Math.abs(data[i] - data[i - 1]));
        if (sel.some(function (v) { return v < d * 0.55 || v > d * 1.45; })) return null;
        kepala = [s.unit].concat([1, 2, 3, 4, 5].map(function (x) { return "ke-" + x; }));
        baris = [["Jumlah"].concat(data.map(function (v) { return n(v); }))];
        ket = "Dari periode ke periode datanya " + (s.naik ? "naik" : "turun") + " sekitar " + d + " (" + (s.naik ? "kenaikan" : "penurunan") + "nya " + sel.join(", ") + "). Jika kecenderungan itu berlanjut, nilai berikutnya sekitar " + n(data[4]) + (s.naik ? " + " : " − ") + d + " ≈ " + n(ans) + ".";
        return {
          q: "Tabel berikut mencatat " + s.apa + "." + tabel(kepala, baris, "tengah") + "Jika kecenderungan tersebut berlanjut, perkiraan yang paling masuk akal untuk " + s.unit.toLowerCase() + " ke-6 adalah sekitar …",
          opts: U.pilihanAngka(r, ans, { bulat: true, min: 1, langkah: d }),
          exp: ket + " Penalaran induktif tidak menuntut angka persis, tetapi perkiraan yang paling sesuai dengan pola."
        };
      }
      /* dua kecenderungan berselang-seling: semester I selalu lebih tinggi daripada semester II */
      var hi = 10 * r.int(22, 40), lo = hi - 10 * r.int(8, 14), dh = r.pick([10, 15, 20, 25]), dl = r.pick([10, 15, 20]), th = r.int(2023, 2024);
      var H = [], L = [];
      for (i = 0; i < 3; i++) { H.push(hi + i * dh + r.int(-2, 2)); L.push(lo + i * dl + r.int(-2, 2)); }
      ans = hi + 3 * dh;
      var lanjutRendah = lo + 3 * dl;
      if (Math.abs(ans - lanjutRendah) < 40) return null;
      salah = [lanjutRendah, L[2], H[2] - (H[2] % 5), Math.round((ans + lanjutRendah) / 20) * 10];
      return {
        q: "Tabel berikut mencatat jumlah pemohon paspor di sebuah kantor imigrasi." +
          tabel(["Tahun", "Semester I", "Semester II"], [0, 1, 2].map(function (k) { return [String(th + k), n(H[k]), n(L[k])]; }), "tengah") +
          "Jika kecenderungan tersebut berlanjut, perkiraan yang paling masuk akal untuk semester I tahun " + (th + 3) + " adalah sekitar …",
        opts: U.pilihanAngka(r, ans, { salah: salah, bulat: true, min: 1, langkah: r.pick([10, 20]) }),
        exp: "Bandingkan semester yang sama. Semester I: " + H.map(function (v) { return n(v); }).join(", ") + " (naik sekitar " + dh + " per tahun), sedangkan semester II selalu lebih rendah. Perkiraan semester I berikutnya sekitar " + n(H[2]) + " + " + dh + " ≈ " + n(ans) + ". Melanjutkan angka semester II adalah kekeliruan karena polanya berbeda."
      };
    });
  });

  var KATA_SANDI = ["MEJA", "BUKU", "PINTU", "KOTA", "DESA", "PASAR", "SURAT", "RAPAT", "DINAS", "KANTOR", "JALAN", "LAMPU", "KERTAS", "PETA", "TINTA",
    "ARSIP", "BERKAS", "WARGA", "NEGARA", "SIDANG", "PAJAK", "HAKIM", "GURU", "CAMAT", "LURAH", "BIDAN", "TUGAS", "UJIAN", "KAPAL", "TABEL", "MODAL", "HUTAN", "SUNGAI", "PANTAI"];
  function geserHuruf(c, k) { return U.HURUF.charAt((U.HURUF.indexOf(c) + k + 260) % 26); }
  function ubah(w, f) { return w.split("").map(f).join(""); }
  var SANDI = [
    { ket: "setiap huruf diganti dengan huruf sesudahnya dalam abjad", f: function (w) { return ubah(w, function (c) { return geserHuruf(c, 1); }); } },
    { ket: "setiap huruf diganti dengan huruf sebelumnya dalam abjad", f: function (w) { return ubah(w, function (c) { return geserHuruf(c, -1); }); } },
    { ket: "setiap huruf digeser dua huruf ke depan dalam abjad", f: function (w) { return ubah(w, function (c) { return geserHuruf(c, 2); }); } },
    { ket: "urutan hurufnya dibalik", f: function (w) { return w.split("").reverse().join(""); } },
    { ket: "urutan hurufnya dibalik, lalu setiap huruf diganti dengan huruf sesudahnya", f: function (w) { return ubah(w.split("").reverse().join(""), function (c) { return geserHuruf(c, 1); }); } },
    { ket: "huruf pertama digeser 1 huruf ke depan, huruf kedua 2 huruf, huruf ketiga 3 huruf, dan seterusnya", f: function (w) { return ubah(w, function (c, i) { return geserHuruf(c, i + 1); }); } },
    { ket: "huruf pada urutan ganjil digeser satu huruf ke depan, sedangkan huruf pada urutan genap digeser satu huruf ke belakang", f: function (w) { return ubah(w, function (c, i) { return geserHuruf(c, i % 2 === 0 ? 1 : -1); }); } },
    { ket: "setiap dua huruf yang berdampingan ditukar tempatnya (huruf terakhir tetap bila jumlah hurufnya ganjil)", f: function (w) { var o = ""; for (var i = 0; i < w.length; i += 2) o += (w.charAt(i + 1) || "") + w.charAt(i); return o; } },
    { ket: "setiap huruf digeser dua huruf ke belakang dalam abjad", f: function (w) { return ubah(w, function (c) { return geserHuruf(c, -2); }); } }
  ];
  reg("induktif", "induktif-sandi", "Memecahkan sandi dari contoh", 2, function (r) {
    return ulang(function () {
      var w = r.sample(KATA_SANDI, 3), R = r.pick(SANDI), lain = SANDI.filter(function (x) { return x !== R; });
      /* contoh harus cukup untuk menyingkirkan aturan lain */
      if (lain.some(function (x) { return x.f(w[0]) === R.f(w[0]) && x.f(w[1]) === R.f(w[1]); })) return null;
      var benar = R.f(w[2]), salah = lain.map(function (x) { return x.f(w[2]); });
      return {
        q: 'Dalam suatu sandi, kata <span class="sandi">' + w[0] + '</span> ditulis <span class="sandi">' + R.f(w[0]) + '</span> dan kata <span class="sandi">' + w[1] + '</span> ditulis <span class="sandi">' + R.f(w[1]) +
          '</span>. Dengan aturan yang sama, kata <span class="sandi">' + w[2] + "</span> ditulis …",
        opts: U.pilihan(r, benar, salah),
        exp: "Dari kedua contoh terlihat aturannya: " + R.ket + ". Dengan aturan itu, " + w[2] + " menjadi " + benar + "."
      };
    });
  });

  reg("induktif", "induktif-prakiraan", "Memperkirakan kasus baru", 2.5, function (r) {
    var t = r.pick(T.induktif.filter(function (x) { return x.kasus; })), es = r.sample(t.entitas, r.int(3, 4));
    var amatan = '<div class="premis">' + t.latar + "<ul>" + es.map(function (e) { return "<li>" + t.amatan.replace("{e}", e) + "</li>"; }).join("") + "</ul></div>";
    var H = U.cap(t.h) + " " + t.di;
    return {
      q: amatan + t.kasus + " Perkiraan yang paling masuk akal berdasarkan data tersebut adalah …",
      opts: U.pilihan(r, H + " kemungkinan besar akan " + t.arah + ".", [
        H + " pasti akan " + t.arah + " dengan besaran yang sama.",
        H + " kemungkinan besar akan " + t.lawan + ".",
        H + " tidak akan berubah sama sekali.",
        "Tidak ada perkiraan apa pun yang dapat dibuat dari data tersebut.",
        H + " pasti akan " + t.lawan + "."
      ]),
      exp: "Pada semua kasus yang diamati, tindakan yang sama diikuti hasil yang sama, yaitu " + t.h + " " + t.arah + ". Kasus baru serupa dengan kasus-kasus itu, sehingga hasil yang sama paling mungkin terjadi. Karena penalaran induktif hanya memberi kemungkinan, pernyataan “pasti” terlalu kuat."
    };
  });

  /* ================= PENALARAN ANALITIS ================= */

  var JABATAN = ["analis kebijakan", "pranata komputer", "arsiparis", "auditor", "penyuluh", "pengelola pengadaan"];
  reg("analitis", "analitis-syarat", "Menyaring pelamar menurut syarat", 2.5, function (r) {
    return ulang(function () {
      var maxU = r.pick([28, 30, 32, 35]), minI = r.pick([2.75, 3, 3.25]), minS = r.pick([450, 475, 500]), minK = r.pick([1, 2, 3]), bebas = minK + r.pick([2, 3]);
      var adaBebas = r.bool(0.6), hitung = r.bool(0.4), jml = hitung ? 6 : 5, nm = r.sample(U.NAMA, jml);
      function buat(tipe) {
        var o = { u: r.int(23, maxU), i: Math.min(4, minI + r.int(0, 12) * 0.05), s: minS + 5 * r.int(0, 20), k: r.int(minK, bebas - 1), tipe: tipe };
        if (tipe === "usia") { o.u = maxU + r.int(1, 3); o.alasan = "usianya " + o.u + " tahun, melebihi batas"; }
        else if (tipe === "ipk") { o.i = minI - r.pick([0.05, 0.1, 0.15, 0.2]); o.alasan = "IPK-nya " + n(o.i, 2) + ", di bawah batas"; }
        else if (tipe === "skor") { o.s = minS - 5 * r.int(1, 8); o.alasan = "skor bahasanya " + o.s + ", di bawah batas" + (adaBebas ? ", dan pengalamannya " + o.k + " tahun belum cukup untuk pengecualian" : ""); }
        else if (tipe === "kerja") { o.k = minK - 1; o.alasan = "pengalaman kerjanya baru " + o.k + " tahun"; }
        else if (tipe === "bebas") { o.s = minS - 5 * r.int(1, 8); o.k = bebas + r.int(0, 3); o.alasan = "skor bahasanya " + o.s + ", tetapi pengalamannya " + o.k + " tahun sehingga dibebaskan dari syarat skor"; }
        else { o.alasan = "semua syarat terpenuhi"; }
        o.i = Math.round(o.i * 100) / 100;
        o.lolos = tipe === "ok" || tipe === "bebas";
        return o;
      }
      var gagal = ["usia", "ipk", "skor", "kerja"], lolosT = adaBebas ? ["ok", "bebas"] : ["ok"], tipe = [], i;
      var nLolos = hitung ? r.int(1, 5) : 1;
      for (i = 0; i < nLolos; i++) tipe.push(adaBebas && i === 0 && r.bool(0.6) ? "bebas" : r.pick(lolosT));
      var sisa = r.shuffle(gagal);
      for (i = 0; tipe.length < jml; i++) tipe.push(sisa[i % 4]);
      if (adaBebas && tipe.indexOf("skor") < 0 && tipe.indexOf("bebas") < 0) return null;
      var org = r.shuffle(tipe).map(buat);
      var st = ["Usia paling tinggi " + maxU + " tahun.", "IPK paling rendah " + n(minI, 2) + ".", "Skor tes bahasa Inggris paling rendah " + minS + ".", "Pengalaman kerja paling sedikit " + minK + " tahun."];
      if (adaBebas) st.push("Pelamar dengan pengalaman kerja " + bebas + " tahun atau lebih dibebaskan dari syarat skor tes bahasa Inggris.");
      var tb = tabel(["Nama", "Usia", "IPK", "Skor", "Pengalaman"], org.map(function (o, k) { return [nm[k], o.u + " th", n(o.i, 2), String(o.s), o.k + " th"]; }));
      var rinci = org.map(function (o, k) { return nm[k] + (o.lolos ? " lolos" : " gugur") + " (" + o.alasan + ")"; }).join("; ") + ".";
      var awal = "Seleksi administrasi formasi " + r.pick(JABATAN) + " menetapkan ketentuan berikut." + syarat(st) + "Data pelamar:" + tb;
      if (hitung) {
        return {
          q: awal + "Banyak pelamar yang lolos seleksi administrasi adalah …",
          opts: [1, 2, 3, 4, 5].map(function (v) { return { t: v + " orang", s: v === nLolos ? 5 : 0 }; }),
          exp: rinci + " Jadi, yang lolos " + nLolos + " orang."
        };
      }
      return {
        q: awal + "Pelamar yang lolos seleksi administrasi adalah …",
        opts: org.map(function (o, k) { return { t: nm[k], s: o.lolos ? 5 : 0 }; }),
        exp: rinci
      };
    });
  });

  var PASANG = [
    { buka: "Lima pegawai baru, yaitu {n}, masing-masing ditempatkan di satu kota yang berbeda: {k}.", v: "ditempatkan di", kat: ["Medan", "Bandung", "Surabaya", "Makassar", "Jayapura"], yang: "Pegawai yang ditempatkan di {k} adalah …", di: "{n} ditempatkan di …" },
    { buka: "Lima peserta pelatihan, yaitu {n}, masing-masing menyajikan makalah pada hari yang berbeda: {k}.", v: "menyajikan makalah pada hari", kat: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"], yang: "Peserta yang menyajikan makalah pada hari {k} adalah …", di: "{n} menyajikan makalah pada hari …" },
    { buka: "Lima anggota panitia, yaitu {n}, masing-masing memegang satu seksi yang berbeda: {k}.", v: "memegang seksi", kat: ["acara", "konsumsi", "perlengkapan", "dokumentasi", "humas"], yang: "Anggota panitia yang memegang seksi {k} adalah …", di: "{n} memegang seksi …" },
    { buka: "Lima pegawai, yaitu {n}, masing-masing menerima map dengan warna yang berbeda: {k}.", v: "menerima map", kat: ["merah", "kuning", "hijau", "biru", "putih"], yang: "Pegawai yang menerima map {k} adalah …", di: "{n} menerima map berwarna …" },
    { buka: "Lima pegawai, yaitu {n}, masing-masing mengikuti satu pelatihan yang berbeda: {k}.", v: "mengikuti pelatihan", kat: ["kearsipan", "keuangan", "pengadaan", "kehumasan", "kepemimpinan"], yang: "Pegawai yang mengikuti pelatihan {k} adalah …", di: "{n} mengikuti pelatihan …" }
  ];
  reg("analitis", "analitis-pasang", "Memasangkan dari petunjuk", 3, function (r) {
    return ulang(function () {
      var S = r.pick(PASANG), nm = r.sample(U.NAMA, 5), kat = S.kat, sol = r.shuffle([0, 1, 2, 3, 4]); /* sol[orang] = kategori */
      var semua = semuaPermutasi(5), siapa = []; sol.forEach(function (k, o) { siapa[k] = o; });
      function uji(c, p) {
        if (c.t === "pos") return p[c.o] === c.k;
        if (c.t === "neg") return p[c.o] !== c.k;
        if (c.t === "neg2") return p[c.o] !== c.k && p[c.o] !== c.k2;
        if (c.t === "atau") return p[c.o] === c.k || p[c.o] === c.k2;
        return p[c.o] === c.k || p[c.o2] === c.k; /* yang */
      }
      function teks(c) {
        if (c.t === "pos") return nm[c.o] + " " + S.v + " " + kat[c.k] + ".";
        if (c.t === "neg") return nm[c.o] + " tidak " + S.v + " " + kat[c.k] + ".";
        if (c.t === "neg2") return nm[c.o] + " tidak " + S.v + " " + kat[c.k] + " maupun " + kat[c.k2] + ".";
        if (c.t === "atau") return nm[c.o] + " " + S.v + " " + kat[c.k] + " atau " + kat[c.k2] + ".";
        return "Yang " + S.v + " " + kat[c.k] + " adalah " + nm[c.o] + " atau " + nm[c.o2] + ".";
      }
      var calon = [], o, k, k2;
      for (o = 0; o < 5; o++) {
        for (k = 0; k < 5; k++) {
          if (k === sol[o]) continue;
          calon.push({ t: "neg", o: o, k: k });
          for (k2 = k + 1; k2 < 5; k2++) if (k2 !== sol[o]) calon.push({ t: "neg2", o: o, k: k, k2: k2 });
          calon.push(r.bool() ? { t: "atau", o: o, k: sol[o], k2: k } : { t: "atau", o: o, k: k, k2: sol[o] });
        }
        for (var o2 = 0; o2 < 5; o2++) if (o2 !== o) calon.push(r.bool() ? { t: "yang", k: sol[o], o: o, o2: o2 } : { t: "yang", k: sol[o], o: o2, o2: o });
      }
      calon = r.shuffle(calon);
      var pakai = [{ t: "pos", o: r.int(0, 4) }]; pakai[0].k = sol[pakai[0].o];
      var hidup = semua.filter(function (p) { return uji(pakai[0], p); });
      for (var i = 0; i < calon.length && hidup.length > 1 && pakai.length < 7; i++) {
        var baru = hidup.filter(function (p) { return uji(calon[i], p); });
        if (baru.length < hidup.length && baru.length <= hidup.length * 0.72) { pakai.push(calon[i]); hidup = baru; }
      }
      if (hidup.length !== 1) return null;
      /* buang petunjuk yang ternyata tidak diperlukan */
      for (i = pakai.length - 1; i >= 1; i--) {
        var tanpa = pakai.filter(function (_, j) { return j !== i; });
        if (semua.filter(function (p) { return tanpa.every(function (c) { return uji(c, p); }); }).length === 1) pakai = tanpa;
      }
      if (pakai.length < 4 || pakai.length > 6) return null;
      /* orang yang ditanyakan tidak boleh sudah pasti hanya dari satu atau dua petunjuk */
      function gampang(o) {
        for (var p1 = 0; p1 < pakai.length; p1++) for (var p2 = p1; p2 < pakai.length; p2++) {
          if (semua.every(function (p) { return !uji(pakai[p1], p) || !uji(pakai[p2], p) || p[o] === sol[o]; })) return true;
        }
        return false;
      }
      var bebasO = [0, 1, 2, 3, 4].filter(function (x) { return !gampang(x); });
      if (!bebasO.length) return null;
      var tanyaO = r.pick(bebasO);
      var hasil = "Dengan mencoret kemungkinan yang gugur satu per satu diperoleh: " + nm.map(function (x, j) { return x + " – " + kat[sol[j]]; }).join("; ") + ". Susunan ini satu-satunya yang memenuhi semua petunjuk.";
      var awal = S.buka.replace("{n}", U.daftar(nm)).replace("{k}", U.daftar(kat)) + syarat(r.shuffle(pakai).map(teks));
      if (r.bool()) {
        return { q: awal + S.di.replace("{n}", nm[tanyaO]), opts: kat.map(function (x, j) { return { t: U.cap(x), s: j === sol[tanyaO] ? 5 : 0 }; }), exp: hasil };
      }
      var urutNama = nm.map(function (x, j) { return { t: x, s: j === tanyaO ? 5 : 0 }; }).sort(function (p, q) { return p.t < q.t ? -1 : 1; });
      return { q: awal + S.yang.replace("{k}", kat[sol[tanyaO]]), opts: urutNama, exp: hasil };
    }, 400);
  });

  var ARAH = ["utara", "timur", "selatan", "barat"], ANTARA = { "utara-timur": "timur laut", "selatan-timur": "tenggara", "selatan-barat": "barat daya", "utara-barat": "barat laut" };
  var TRIPEL = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]];
  reg("analitis", "analitis-arah", "Arah dan jarak", 2.5, function (r) {
    return ulang(function () {
      var tr = r.pick(TRIPEL), k = r.pick([10, 20, 50, 100]), sat = "m";
      if (tr[2] * k > 1500) return null;
      var a1 = r.int(0, 3), kanan = r.bool(), a2 = (a1 + (kanan ? 1 : 3)) % 4, a3 = (a1 + 2) % 4;
      var maju = r.bool(), d3 = k * r.int(2, 9), d1 = maju ? d3 + tr[0] * k : d3 - tr[0] * k, d2 = tr[1] * k;
      if (d1 <= 0) return null;
      var nm = r.pick(U.NAMA), relatif = r.bool(), belok = kanan ? "kanan" : "kiri";
      var cerita = relatif
        ? nm + " berjalan lurus ke arah " + ARAH[a1] + " sejauh " + n(d1) + " " + sat + ", lalu berbelok ke " + belok + " dan berjalan " + n(d2) + " " + sat + ", kemudian berbelok ke " + belok + " lagi dan berjalan " + n(d3) + " " + sat + "."
        : nm + " berjalan dari kantornya ke arah " + ARAH[a1] + " sejauh " + n(d1) + " " + sat + ", lalu ke arah " + ARAH[a2] + " sejauh " + n(d2) + " " + sat + ", kemudian ke arah " + ARAH[a3] + " sejauh " + n(d3) + " " + sat + ".";
      var sisi = maju ? a1 : a3, ns = sisi % 2 === 0 ? sisi : a2, ew = sisi % 2 === 0 ? a2 : sisi, posisi = ANTARA[ARAH[ns] + "-" + ARAH[ew]];
      var urai = (relatif ? "Setelah berbelok ke " + belok + " ia menghadap " + ARAH[a2] + ", dan setelah berbelok ke " + belok + " lagi ia menghadap " + ARAH[a3] + ". " : "") +
        "Perjalanan ke " + ARAH[a1] + " dan ke " + ARAH[a3] + " saling mengurangi: " + n(Math.max(d1, d3)) + " − " + n(Math.min(d1, d3)) + " = " + n(tr[0] * k) + " " + sat + " ke arah " + ARAH[sisi] + ". Ditambah " + n(d2) + " " + sat + " ke arah " + ARAH[a2] + ", ";
      var j = r.int(0, relatif ? 2 : 1);
      if (j === 0) {
        return {
          q: cerita + " Jarak terdekat " + nm + " dari titik berangkatnya sekarang adalah … " + sat + ".",
          opts: U.pilihanAngka(r, tr[2] * k, { salah: [d1 + d2 + d3, tr[0] * k + d2, d2, d1 + d3, Math.abs(d2 - tr[0] * k)], bulat: true, min: 1, langkah: k }),
          exp: urai + "jarak terdekatnya adalah sisi miring segitiga siku-siku: √(" + n(tr[0] * k) + "² + " + n(d2) + "²) = " + n(tr[2] * k) + " " + sat + "."
        };
      }
      if (j === 1) {
        var lainnya = r.sample(["timur laut", "tenggara", "barat daya", "barat laut", "utara", "timur", "selatan", "barat"].filter(function (x) { return x !== posisi; }), 4);
        return {
          q: cerita + " Dilihat dari titik berangkatnya, posisi " + nm + " sekarang berada di sebelah …",
          opts: U.pilihan(r, U.cap(posisi), lainnya.map(U.cap)),
          exp: urai + "posisinya berada di sebelah " + posisi + " dari titik berangkat."
        };
      }
      return {
        q: cerita + " Sekarang " + nm + " menghadap ke arah …",
        opts: U.pilihan(r, U.cap(ARAH[a3]), [U.cap(ARAH[a1]), U.cap(ARAH[a2]), U.cap(ARAH[(a2 + 2) % 4]), U.cap(posisi)]),
        exp: "Semula ia menghadap " + ARAH[a1] + ". Setelah berbelok ke " + belok + " ia menghadap " + ARAH[a2] + ", dan setelah berbelok ke " + belok + " sekali lagi ia menghadap " + ARAH[a3] + ". Dua kali berbelok ke arah yang sama berarti berbalik arah."
      };
    });
  });

  var PRIA = ["Andi", "Budi", "Dimas", "Fajar", "Hadi", "Joko", "Rizal", "Yusuf", "Bayu", "Eko", "Galih", "Irfan"];
  var WANITA = ["Sari", "Dewi", "Rina", "Wulan", "Maya", "Putri", "Laras", "Nina", "Tika", "Ayu", "Citra", "Indah"];
  var KERABAT = ["Kakek", "Nenek", "Ayah", "Ibu", "Paman", "Bibi", "Sepupu", "Keponakan", "Menantu", "Mertua", "Ipar", "Cucu", "Saudara kandung", "Anak"];
  var KEMBAR = { Kakek: "Nenek", Nenek: "Kakek", Ayah: "Ibu", Ibu: "Ayah", Paman: "Bibi", Bibi: "Paman" };
  reg("analitis", "analitis-keluarga", "Hubungan kekerabatan", 2.5, function (r) {
    var L = r.shuffle(PRIA), W = r.shuffle(WANITA), il = 0, iw = 0;
    function org(pria) { return { n: pria ? L[il++] : W[iw++], l: pria }; }
    var cerita, daftar, j = r.int(0, 2);
    if (j === 0) {
      var a = org(r.bool()), b = org(r.bool()), c = org(r.bool()), d = org(!b.l), e = org(r.bool());
      cerita = a.n + " memiliki dua anak, yaitu " + b.n + " dan " + c.n + ". " + b.n + " menikah dengan " + d.n + " dan mereka memiliki seorang anak bernama " + e.n + ". " + c.n + " belum menikah.";
      daftar = [
        [a, e, a.l ? "Kakek" : "Nenek", a.n + " adalah orang tua " + b.n + ", dan " + b.n + " adalah orang tua " + e.n + "."],
        [e, a, "Cucu", e.n + " adalah anak " + b.n + ", dan " + b.n + " adalah anak " + a.n + "."],
        [c, e, c.l ? "Paman" : "Bibi", c.n + " adalah saudara kandung " + b.n + ", orang tua " + e.n + "."],
        [e, c, "Keponakan", e.n + " adalah anak " + b.n + ", saudara kandung " + c.n + "."],
        [d, a, "Menantu", d.n + " menikah dengan " + b.n + ", anak " + a.n + "."],
        [a, d, "Mertua", a.n + " adalah orang tua " + b.n + ", pasangan " + d.n + "."],
        [c, d, "Ipar", c.n + " adalah saudara kandung " + b.n + ", pasangan " + d.n + "."]
      ];
    } else if (j === 1) {
      var p = org(r.bool()), q = org(r.bool()), s = org(r.bool()), t = org(r.bool()), u = org(r.bool());
      cerita = p.n + " dan " + q.n + " adalah kakak beradik. " + p.n + " memiliki anak bernama " + s.n + ", sedangkan " + q.n + " memiliki anak bernama " + t.n + ". " + t.n + " memiliki anak bernama " + u.n + ".";
      daftar = [
        [s, t, "Sepupu", "Orang tua mereka, " + p.n + " dan " + q.n + ", adalah kakak beradik."],
        [p, t, p.l ? "Paman" : "Bibi", p.n + " adalah saudara kandung " + q.n + ", orang tua " + t.n + "."],
        [t, p, "Keponakan", t.n + " adalah anak " + q.n + ", saudara kandung " + p.n + "."],
        [q, u, q.l ? "Kakek" : "Nenek", q.n + " adalah orang tua " + t.n + ", dan " + t.n + " adalah orang tua " + u.n + "."],
        [u, q, "Cucu", u.n + " adalah anak " + t.n + ", dan " + t.n + " adalah anak " + q.n + "."]
      ];
    } else {
      var x = org(r.bool()), w = org(false), m = org(true);
      var teka = r.pick([
        { c: "Sambil menunjuk seorang anak, " + x.n + " berkata, “Dia adalah anak dari satu-satunya anak ibu saya.”", tanya: x.n + " adalah … dari anak tersebut.", b: x.l ? "Ayah" : "Ibu", e: "Satu-satunya anak dari ibu " + x.n + " adalah " + x.n + " sendiri, sehingga anak itu adalah anak " + x.n + "." },
        { c: "Sambil menunjuk foto seseorang, " + x.n + " berkata, “Dia adalah anak dari satu-satunya saudara kandung ayah saya.”", tanya: "Orang dalam foto itu adalah … dari " + x.n + ".", b: "Sepupu", e: "Saudara kandung ayah adalah paman atau bibi, dan anak dari paman atau bibi adalah sepupu." },
        { c: "Sambil menunjuk seorang pria, " + w.n + " berkata, “Istrinya adalah satu-satunya anak perempuan ayah saya.”", tanya: "Pria itu adalah … dari " + w.n + ".", b: "Suami", e: "Satu-satunya anak perempuan ayah " + w.n + " adalah " + w.n + " sendiri, sehingga pria itu adalah suaminya." },
        { c: "Sambil memperkenalkan seorang wanita, " + m.n + " berkata, “Dia adalah istri dari satu-satunya anak laki-laki ibu saya.”", tanya: "Wanita itu adalah … dari " + m.n + ".", b: "Istri", e: "Satu-satunya anak laki-laki ibu " + m.n + " adalah " + m.n + " sendiri, sehingga wanita itu adalah istrinya." },
        { c: "Sambil menunjuk seorang pria lanjut usia, " + x.n + " berkata, “Anak tunggalnya adalah ayah saya.”", tanya: "Pria itu adalah … dari " + x.n + ".", b: "Kakek", e: "Pria itu adalah ayah dari ayah " + x.n + ", yaitu kakeknya." },
        { c: "Sambil menunjuk seorang wanita, " + x.n + " berkata, “Dia adalah ibu dari satu-satunya saudara kandung ibu saya.”", tanya: "Wanita itu adalah … dari " + x.n + ".", b: "Nenek", e: "Ibu dari saudara kandung ibu " + x.n + " adalah juga ibu dari ibu " + x.n + ", yaitu neneknya." },
        { c: "Sambil menunjuk seorang anak perempuan, " + x.n + " berkata, “Ibunya adalah satu-satunya saudara kandung saya.”", tanya: "Anak perempuan itu adalah … dari " + x.n + ".", b: "Keponakan", e: "Anak dari saudara kandung adalah keponakan." }
      ]);
      var pool = KERABAT.concat(["Suami", "Istri"]).filter(function (v) { return v !== teka.b && v !== KEMBAR[teka.b] && !((teka.b === "Suami" || teka.b === "Istri") && (v === "Suami" || v === "Istri")); });
      return { q: teka.c + " " + teka.tanya, opts: U.pilihan(r, teka.b, r.sample(pool, 6)), exp: teka.e + " Jadi, jawabannya " + teka.b.toLowerCase() + "." };
    }
    var pilih = r.pick(daftar), X = pilih[0], Y = pilih[1], benar = pilih[2];
    var kolam = KERABAT.filter(function (v) { return v !== benar && v !== KEMBAR[benar]; });
    return {
      q: cerita + " Dalam keluarga itu, " + X.n + " adalah … dari " + Y.n + ".",
      opts: U.pilihan(r, benar, r.sample(kolam, 6)),
      exp: pilih[3] + " Jadi, " + X.n + " adalah " + benar.toLowerCase() + " dari " + Y.n + "."
    };
  });

  reg("analitis", "analitis-meja", "Duduk mengelilingi meja bundar", 2.5, function (r) {
    return ulang(function () {
      var nm = r.sample(U.NAMA, 6), kursi = [0].concat(r.shuffle([1, 2, 3, 4, 5])); /* kursi[orang] */
      var semua = semuaPermutasi(5).map(function (p) { return [0].concat(p.map(function (v) { return v + 1; })); });
      function jarak(p, a, b) { var d = Math.abs(p[a] - p[b]); return Math.min(d, 6 - d); }
      function uji(c, p) {
        if (c.t === "hadap") return jarak(p, c.a, c.b) === 3;
        if (c.t === "sebelah") return jarak(p, c.a, c.b) === 1;
        if (c.t === "bukan") return jarak(p, c.a, c.b) !== 1;
        if (c.t === "selang") return jarak(p, c.a, c.b) === 2;
        return jarak(p, c.a, c.b) === 1 && jarak(p, c.a, c.c) === 1; /* antara */
      }
      function teks(c) {
        if (c.t === "hadap") return nm[c.a] + " duduk berhadapan dengan " + nm[c.b] + ".";
        if (c.t === "sebelah") return nm[c.a] + " duduk bersebelahan dengan " + nm[c.b] + ".";
        if (c.t === "bukan") return nm[c.a] + " tidak duduk bersebelahan dengan " + nm[c.b] + ".";
        if (c.t === "selang") return "Di antara " + nm[c.a] + " dan " + nm[c.b] + " terdapat tepat satu orang.";
        return nm[c.a] + " duduk tepat di antara " + nm[c.b] + " dan " + nm[c.c] + ".";
      }
      var tanya = r.int(0, 5), jenis = r.int(0, 1), calon = [], a, b, c;
      for (a = 0; a < 6; a++) for (b = a + 1; b < 6; b++) {
        var d = jarak(kursi, a, b), balik = r.bool(), x = balik ? b : a, y = balik ? a : b;
        if (d === 3) { if (!(jenis === 0 && (a === tanya || b === tanya))) calon.push({ t: "hadap", a: x, b: y }); }
        else if (d === 1) { if (!(jenis === 1 && (a === tanya || b === tanya))) calon.push({ t: "sebelah", a: x, b: y }); }
        else { calon.push({ t: "selang", a: x, b: y }); calon.push({ t: "bukan", a: x, b: y }); }
      }
      for (a = 0; a < 6; a++) {
        if (jenis === 1 && a === tanya) continue;
        var tetangga = [0, 1, 2, 3, 4, 5].filter(function (o) { return o !== a && jarak(kursi, a, o) === 1; });
        if (jenis === 1 && tetangga.indexOf(tanya) >= 0) continue;
        calon.push({ t: "antara", a: a, b: tetangga[0], c: tetangga[1] });
      }
      calon = r.shuffle(calon);
      var pakai = [], hidup = semua;
      for (var i = 0; i < calon.length && hidup.length > 2 && pakai.length < 6; i++) {
        var baru = hidup.filter(function (p) { return uji(calon[i], p); });
        if (baru.length < hidup.length && baru.length <= hidup.length * 0.7) { pakai.push(calon[i]); hidup = baru; }
      }
      if (hidup.length !== 2) return null; /* tersisa susunan itu dan cerminannya */
      for (i = pakai.length - 1; i >= 0; i--) {
        var tanpa = pakai.filter(function (_, k) { return k !== i; });
        if (semua.filter(function (p) { return tanpa.every(function (cl) { return uji(cl, p); }); }).length === 2) pakai = tanpa;
      }
      if (pakai.length < 3 || pakai.length > 5) return null;
      /* jawaban tidak boleh sudah pasti hanya dari satu atau dua keterangan */
      function tanda(p) { return [0, 1, 2, 3, 4, 5].filter(function (o) { return o !== tanya && jarak(p, tanya, o) === (jenis === 0 ? 3 : 1); }).join(); }
      var kunciMeja = tanda(kursi);
      for (var c1 = 0; c1 < pakai.length; c1++) for (var c2 = c1; c2 < pakai.length; c2++) {
        if (semua.every(function (p) { return !uji(pakai[c1], p) || !uji(pakai[c2], p) || tanda(p) === kunciMeja; })) return null;
      }
      var urut = [0, 1, 2, 3, 4, 5].sort(function (p, q) { return kursi[p] - kursi[q]; });
      var keliling = "Urutan duduk melingkar yang memenuhi semua keterangan: " + urut.map(function (o) { return nm[o]; }).join(" – ") + " – kembali ke " + nm[urut[0]] + " (atau cerminannya).";
      var awal = "Enam orang, yaitu " + U.daftar(nm) + ", duduk mengelilingi meja bundar dengan jarak yang sama." + syarat(pakai.map(teks));
      var lain = [0, 1, 2, 3, 4, 5].filter(function (o) { return o !== tanya; });
      if (jenis === 0) {
        var depan = lain.filter(function (o) { return jarak(kursi, tanya, o) === 3; })[0];
        return {
          q: awal + "Orang yang duduk berhadapan dengan " + nm[tanya] + " adalah …",
          opts: lain.map(function (o) { return { t: nm[o], s: o === depan ? 5 : 0 }; }).sort(function (p, q) { return p.t < q.t ? -1 : 1; }),
          exp: keliling + " Yang berhadapan dengan " + nm[tanya] + " adalah " + nm[depan] + "."
        };
      }
      var tet = lain.filter(function (o) { return jarak(kursi, tanya, o) === 1; }), pasangan = [];
      function ps(p, q) { return [nm[p], nm[q]].sort().join(" dan "); }
      for (a = 0; a < 5; a++) for (b = a + 1; b < 5; b++) pasangan.push(ps(lain[a], lain[b]));
      return {
        q: awal + "Dua orang yang duduk di sebelah " + nm[tanya] + " adalah …",
        opts: U.pilihan(r, ps(tet[0], tet[1]), pasangan),
        exp: keliling + " Yang duduk di sebelah " + nm[tanya] + " adalah " + ps(tet[0], tet[1]) + "."
      };
    }, 400);
  });

  var PERKARA = [
    { buka: "Salah satu dari lima pegawai lupa mengunci ruang arsip.", siapa: "yang lupa mengunci ruang arsip", pelaku: "yang lupa mengunci", tanya: "Pegawai yang lupa mengunci ruang arsip adalah …" },
    { buka: "Salah satu dari lima pegawai menghilangkan stempel dinas.", siapa: "yang menghilangkan stempel", pelaku: "yang menghilangkan", tanya: "Pegawai yang menghilangkan stempel dinas adalah …" },
    { buka: "Salah satu dari lima peserta rapat memecahkan gelas di ruang rapat.", siapa: "yang memecahkan gelas", pelaku: "yang memecahkan", tanya: "Peserta yang memecahkan gelas adalah …" },
    { buka: "Salah satu dari lima pegawai mengirim surat ke alamat yang salah.", siapa: "yang salah mengirim surat", pelaku: "yang salah mengirim", tanya: "Pegawai yang salah mengirim surat adalah …" }
  ];
  reg("analitis", "analitis-jujur", "Siapa yang berkata benar", 2.5, function (r) {
    return ulang(function () {
      var nm = r.sample(U.NAMA, 5), S = r.pick(PERKARA), satuBenar = r.bool(), target = satuBenar ? 1 : 4, st = [], i;
      for (i = 0; i < 5; i++) {
        var lain = [0, 1, 2, 3, 4].filter(function (o) { return o !== i; }), jenis = r.weighted([{ k: "tuduh", bobot: 3 }, { k: "sangkal", bobot: 2 }, { k: "bela", bobot: 2 }, { k: "antara", bobot: 2 }]).k;
        if (jenis === "tuduh") st.push({ t: jenis, x: r.pick(lain) });
        else if (jenis === "sangkal") st.push({ t: jenis });
        else if (jenis === "bela") st.push({ t: jenis, x: r.pick(lain) });
        else { var dua = r.sample(lain, 2); st.push({ t: jenis, x: dua[0], y: dua[1] }); }
      }
      if (new Set(st.map(function (s) { return s.t; })).size < 3) return null;
      function benar(s, i2, p) {
        if (s.t === "tuduh") return p === s.x;
        if (s.t === "sangkal") return p !== i2;
        if (s.t === "bela") return p !== s.x;
        return p === s.x || p === s.y;
      }
      function ucap(s) {
        if (s.t === "tuduh") return nm[s.x] + " " + S.pelaku + ".";
        if (s.t === "sangkal") return "Bukan saya " + S.pelaku + ".";
        if (s.t === "bela") return "Bukan " + nm[s.x] + " " + S.pelaku + ".";
        return "Pelakunya " + nm[s.x] + " atau " + nm[s.y] + ".";
      }
      var hitung = [0, 1, 2, 3, 4].map(function (p) { return st.filter(function (s, i2) { return benar(s, i2, p); }).length; });
      var cocok = [0, 1, 2, 3, 4].filter(function (p) { return hitung[p] === target; });
      if (cocok.length !== 1) return null;
      var pelaku = cocok[0], jujur = [0, 1, 2, 3, 4].filter(function (i2) { return benar(st[i2], i2, pelaku) === satuBenar; });
      return {
        q: S.buka + " Ketika ditanya, mereka menjawab sebagai berikut." + syarat(st.map(function (s, i2) { return "<b>" + nm[i2] + ":</b> “" + ucap(s) + "”"; })) +
          "Jika hanya satu orang yang " + (satuBenar ? "berkata benar" : "berbohong") + ", " + S.tanya.charAt(0).toLowerCase() + S.tanya.slice(1),
        opts: nm.map(function (x, p) { return { t: x, s: p === pelaku ? 5 : 0 }; }),
        exp: "Uji setiap kemungkinan pelaku dan hitung banyak pernyataan yang benar: " + nm.map(function (x, p) { return x + " → " + hitung[p]; }).join("; ") + ". Hanya jika pelakunya " + nm[pelaku] + " terdapat tepat " +
          (satuBenar ? "satu pernyataan yang benar" : "satu pernyataan yang salah (empat benar)") + ", yaitu pernyataan " + nm[jujur[0]] + "."
      };
    }, 600);
  });
})(typeof window !== "undefined" ? window : globalThis);
