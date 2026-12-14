/* SipalingASN — pembuat soal TIU numerik, bagian 2
   Ragam tambahan agar soal tidak terasa seragam: operasi yang didefinisikan, taksiran,
   deret bersisip dan pola tabel, perbandingan tiga besaran, serta soal cerita kontekstual.
   Memakai alat bantu dari js/gen-numerik.js (CPNS.alat.numerik). */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U, n = U.num, A = CPNS.alat.numerik;
  var ulang = A.ulang, fr = A.fr, pk = A.pk, durasi = A.durasi, banding = A.banding;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TIU", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  function N(v) { return n(v); }
  function kur(v) { return v < 0 ? "(" + n(v) + ")" : n(v); }
  function persen(v) { return n(v) + "%"; }
  function plus(v) { return (v < 0 ? "−" : "+") + Math.abs(v); }
  function jumlah(a) { return a.reduce(function (p, c) { return p + c; }, 0); }
  function hrf(p) { return U.HURUF.charAt(p - 1); }
  CPNS.alat.tabel = tabel;
  function tabel(kepala, baris, kelas) {
    return '<div class="gulir"><table class="tabel-data' + (kelas ? " " + kelas : "") + '"><thead><tr>' +
      kepala.map(function (k) { return "<th>" + k + "</th>"; }).join("") + "</tr></thead><tbody>" +
      baris.map(function (b) { return "<tr>" + b.map(function (s) { return "<td>" + s + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>";
  }

  /* ================= BERHITUNG ================= */

  reg("berhitung", "hitung-operasi", "Operasi yang didefinisikan", 2, function (r) {
    return ulang(function () {
      var p = r.int(2, 4), q = r.int(2, 5);
      var D = r.pick([
        { t: "a ⊕ b = " + p + "a − b", f: function (a, b) { return p * a - b; } },
        { t: "a ⊕ b = " + p + "a + " + q + "b", f: function (a, b) { return p * a + q * b; } },
        { t: "a ⊕ b = ab − a − b", f: function (a, b) { return a * b - a - b; } },
        { t: "a ⊕ b = a<sup>2</sup> − b", f: function (a, b) { return a * a - b; } },
        { t: "a ⊕ b = (a + b)(a − b)", f: function (a, b) { return (a + b) * (a - b); } },
        { t: "a ⊕ b = ab + a", f: function (a, b) { return a * b + a; } },
        { t: "a ⊕ b = a − " + q + "b", f: function (a, b) { return a - q * b; } }
      ]);
      var x = r.int(2, 7), y = r.int(2, 7), z = r.int(2, 9), kiri = r.bool();
      if (x === y || y === z) return null;
      var dalam = kiri ? D.f(x, y) : D.f(y, z), ans = kiri ? D.f(dalam, z) : D.f(x, dalam);
      if (Math.abs(ans) > 600 || Math.abs(dalam) > 40 || dalam === 0) return null;
      var lain = kiri ? D.f(x, D.f(y, z)) : D.f(D.f(x, y), z);
      var balik = kiri ? D.f(z, dalam) : D.f(dalam, x);
      var teks = kiri ? "(" + x + " ⊕ " + y + ") ⊕ " + z : x + " ⊕ (" + y + " ⊕ " + z + ")";
      return {
        q: "Untuk setiap bilangan a dan b didefinisikan " + D.t + ". Nilai dari " + teks + " adalah …",
        opts: U.pilihanAngka(r, ans, { salah: [lain, balik, dalam, -ans], bulat: true, langkah: r.pick([1, 2, 3]) }),
        exp: "Kerjakan yang di dalam kurung lebih dulu: " + (kiri ? x + " ⊕ " + y : y + " ⊕ " + z) + " = " + n(dalam) + ". Kemudian " +
          (kiri ? kur(dalam) + " ⊕ " + z : x + " ⊕ " + kur(dalam)) + " = " + n(ans) + ". Perhatikan bilangan mana yang berperan sebagai a dan mana sebagai b."
      };
    });
  });

  var SETARA = [[1, 8], [3, 8], [5, 8], [7, 8], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 2], [3, 20], [7, 20]];
  reg("berhitung", "hitung-bentuk", "Pecahan, desimal, dan persen sekaligus", 2.5, function (r) {
    return ulang(function () {
      var s = r.sample(SETARA, 3), rupa = r.shuffle([0, 1, 2]);
      var suku = s.map(function (e, i) {
        var M = e[1] * r.int(2, e[1] >= 20 ? 6 : 15), des = e[0] / e[1], v = e[0] * M / e[1];
        var t = rupa[i] === 0 ? fr(e[0], e[1]) : rupa[i] === 1 ? n(des) : persen(des * 100);
        return { t: t, M: M, v: v, ket: (rupa[i] === 0 ? "" : t + " = " + fr(e[0], e[1]) + ", sehingga ") + t + " × " + n(M) + " = " + n(v) };
      });
      var ans = suku[0].v + suku[1].v - suku[2].v;
      if (ans <= 0) return null;
      return {
        q: "Nilai dari " + suku[0].t + " × " + n(suku[0].M) + " + " + suku[1].t + " × " + n(suku[1].M) + " − " + suku[2].t + " × " + n(suku[2].M) + " adalah …",
        opts: U.pilihanAngka(r, ans, { salah: [suku[0].v + suku[1].v + suku[2].v, Math.abs(suku[0].v - suku[1].v + suku[2].v), suku[0].v + suku[1].v], bulat: true, min: 1, langkah: r.pick([1, 2, 5]) }),
        exp: "Ubah semua bentuk ke pecahan agar mudah dihitung. " + suku.map(function (x) { return x.ket; }).join("; ") + ". Jadi " + n(suku[0].v) + " + " + n(suku[1].v) + " − " + n(suku[2].v) + " = " + n(ans) + "."
      };
    });
  });

  reg("berhitung", "hitung-taksiran", "Menaksir hasil hitung", 1.8, function (r) {
    return ulang(function () {
      var E, T, teks, bulat;
      function geser(v, list) { return Math.round((v + r.pick(list)) * 100) / 100; }
      if (r.bool(0.6)) {
        var a = r.pick([20, 25, 30, 40, 50, 60, 80]), b = r.pick([5, 8, 10, 12, 15, 20]), c = r.pick([4, 5, 8, 10]);
        if ((a * b) % c !== 0) return null;
        var a1 = geser(a, [-0.2, -0.1, 0.1, 0.2]), b1 = geser(b, [-0.1, -0.05, 0.05, 0.1]), c1 = geser(c, [-0.05, -0.02, 0.02, 0.05]);
        E = a * b / c; T = a1 * b1 / c1;
        teks = n(a1) + " × " + n(b1) + " : " + n(c1);
        bulat = n(a1) + " ≈ " + a + ", " + n(b1) + " ≈ " + b + ", dan " + n(c1) + " ≈ " + c + ", sehingga hasilnya kira-kira " + a + " × " + b + " : " + c + " = " + n(E);
      } else {
        var p = r.pick([10, 20, 25, 40, 50, 75]), M = 40 * r.int(4, 30);
        var p1 = geser(p, [-0.2, -0.1, 0.1, 0.2]), M1 = M + r.pick([-3, -2, -1, 1, 2, 3]);
        E = p * M / 100; T = p1 * M1 / 100;
        teks = n(p1) + "% dari " + n(M1);
        bulat = n(p1) + "% ≈ " + p + "% dan " + n(M1) + " ≈ " + n(M) + ", sehingga hasilnya kira-kira " + p + "% × " + n(M) + " = " + n(E);
      }
      if (E < 8) return null;
      var langkah = E >= 100 ? Math.round(E / 100) * 10 : Math.max(1, Math.round(E * 0.1));
      if (langkah < E * 0.07 || Math.abs(T - E) > langkah * 0.3) return null;
      return {
        q: "Nilai yang paling mendekati hasil dari " + teks + " adalah …",
        opts: U.pilihanAngka(r, E, { bulat: true, min: 1, langkah: langkah }),
        exp: "Tidak perlu menghitung persis. Bulatkan dulu: " + bulat + ". Nilai sebenarnya sekitar " + n(Math.round(T * 10) / 10) + "."
      };
    });
  });

  function teksRasio(a) {
    var g = a.reduce(function (p, c) { return U.gcd(p, c); });
    return a.map(function (v) { return v / g; }).join(" : ");
  }
  reg("berhitung", "hitung-rasio", "Perbandingan gabungan", 1.8, function (r) {
    return ulang(function () {
      var p = r.int(2, 7), q = r.int(2, 7), s1 = r.int(2, 7), s2 = r.int(2, 7);
      if (U.gcd(p, q) !== 1 || U.gcd(s1, s2) !== 1 || p === q || s1 === s2 || q === s1) return null;
      var tiga = r.bool(0.45), L = U.lcm(q, s1), a = p * L / q, c = s2 * L / s1, benar, salah;
      if (tiga) {
        benar = teksRasio([a, L, c]);
        salah = [[p, q, s2], [p * s1, q * s2, q * s1], [p * s1, q * s1, s2], [p, q * s1, q * s2], [p * s2, q * s2, q * s1], [p + s1, q, s2 + q]].map(teksRasio);
      } else {
        benar = teksRasio([a, c]);
        salah = [[p, s2], [p * s2, q * s1], [q * s2, p * s1], [p + s1, q + s2], [s1, q], [p * q, s1 * s2]].map(teksRasio);
      }
      return {
        q: "Jika a : b = " + p + " : " + q + " dan b : c = " + s1 + " : " + s2 + ", maka " + (tiga ? "a : b : c" : "a : c") + " = …",
        opts: U.pilihan(r, benar, salah),
        exp: "Samakan nilai b pada kedua perbandingan dengan KPK dari " + q + " dan " + s1 + ", yaitu " + L + ". Diperoleh a : b = " + a + " : " + L + " dan b : c = " + L + " : " + c +
          ", sehingga a : b : c = " + teksRasio([a, L, c]) + (tiga ? "." : " dan a : c = " + benar + ".")
      };
    });
  });

  /* ================= DERET ================= */

  reg("deret", "deret-sisip", "Suku yang hilang di tengah", 2.2, function (r) {
    return ulang(function () {
      var jenis = r.pick(["bertingkat", "bertingkat", "geometri", "gantian", "fibonacci", "kuadrat"]), t = [], i, ket, a, d, m, k;
      if (jenis === "bertingkat") {
        var d0 = r.int(1, 6), dd = r.int(1, 5), turun = r.bool(0.3);
        t.push(turun ? r.int(120, 170) : r.int(1, 20));
        for (i = 0; i < 6; i++) t.push(t[i] + (turun ? -1 : 1) * (d0 + i * dd));
        ket = "selisih antarsuku berturut-turut " + [0, 1, 2, 3, 4, 5].map(function (j) { return d0 + j * dd; }).join(", ") + (turun ? " (deret menurun)" : "");
      } else if (jenis === "geometri") {
        a = r.int(1, 7); m = r.pick([2, 3]);
        for (i = 0; i < 6; i++) t.push(a * Math.pow(m, i));
        ket = "setiap suku dikalikan " + m;
      } else if (jenis === "gantian") {
        m = r.pick([2, 3]); k = r.pick([-3, -2, -1, 1, 2, 3, 4, 5]);
        var kali = r.bool();
        t.push(r.int(1, 6));
        for (i = 0; i < 6; i++) t.push(((i % 2 === 0) === kali) ? t[i] * m : t[i] + k);
        ket = "operasinya berselang-seling " + (kali ? "×" + m + ", " + plus(k) : plus(k) + ", ×" + m);
      } else if (jenis === "fibonacci") {
        t = [r.int(1, 8), r.int(2, 11)];
        for (i = 2; i < 7; i++) t.push(t[i - 1] + t[i - 2]);
        ket = "setiap suku adalah jumlah dua suku sebelumnya";
      } else {
        a = r.int(1, 8); d = r.int(-3, 5);
        for (i = 0; i < 6; i++) t.push((a + i) * (a + i) + d);
        ket = "suku-sukunya bilangan kuadrat berurutan (" + a + "², " + (a + 1) + "², …)" + (d ? " yang " + (d > 0 ? "ditambah " : "dikurangi ") + Math.abs(d) : "");
      }
      if (t.some(function (v) { return v <= 0 || v > 5000; }) || new Set(t).size !== t.length) return null;
      var pos = r.int(2, t.length - 3), ans = t[pos];
      var tampil = t.map(function (v, idx) { return idx === pos ? "…" : n(v); }).join(", ");
      return {
        q: 'Perhatikan deret berikut.<div class="deret">' + tampil + "</div>Bilangan yang tepat untuk mengisi titik-titik adalah …",
        opts: U.pilihanAngka(r, ans, { salah: [(t[pos - 1] + t[pos + 1]) / 2, ans + 1, ans - 1, ans + 2, ans - 2, t[pos - 1] + (t[pos - 1] - t[pos - 2])], bulat: true, min: 1, langkah: 1 }),
        exp: "Pola deret: " + ket + ". Deret lengkapnya " + t.map(N).join(", ") + ", sehingga bilangan yang hilang adalah " + n(ans) + "."
      };
    });
  });

  reg("deret", "deret-pecahan", "Deret pecahan", 1.2, function (r) {
    return ulang(function () {
      var a = r.int(1, 5), da = r.int(1, 4), b = a + r.int(1, 6), db = r.int(1, 5), geo = r.bool(0.3), P = [], Q = [], i;
      for (i = 0; i < 6; i++) { P.push(a + i * da); Q.push(geo ? b * Math.pow(2, i) : b + i * db); }
      for (i = 0; i < 5; i++) if (U.gcd(P[i], Q[i]) !== 1 || P[i] >= Q[i]) return null;
      var salah = [fr(P[4] + 1, Q[4]), fr(P[4], Q[4] + 1), fr(P[3], Q[4]), fr(P[4], Q[3]), fr(P[5], Q[5]), fr(P[4] + da, Q[4]), fr(P[4], Q[5])];
      return {
        q: 'Perhatikan deret berikut.<div class="deret">' + [0, 1, 2, 3].map(function (j) { return fr(P[j], Q[j]); }).join(", ") + ", …</div>Pecahan yang tepat untuk melanjutkan deret tersebut adalah …",
        opts: U.pilihan(r, fr(P[4], Q[4]), salah),
        exp: "Amati pembilang dan penyebut secara terpisah. Pembilang: " + P.slice(0, 4).join(", ") + " (bertambah " + da + "). Penyebut: " + Q.slice(0, 4).join(", ") +
          (geo ? " (dikalikan 2)" : " (bertambah " + db + ")") + ". Suku berikutnya " + fr(P[4], Q[4]) + "."
      };
    });
  });

  reg("deret", "deret-hurufangka", "Deret huruf dan angka", 1.5, function (r) {
    return ulang(function () {
      var p0 = r.int(1, 8), dp = r.int(1, 4), jenis = r.int(0, 2), a = r.int(1, 9), d = r.int(2, 6), num = [], pos = [], i;
      for (i = 0; i < 5; i++) {
        pos.push(p0 + i * dp);
        num.push(jenis === 0 ? a + i * d : jenis === 1 ? a * Math.pow(2, i) : (a + i) * (a + i));
      }
      if (pos[4] + 1 > 26) return null;
      var ketN = jenis === 0 ? "bertambah " + d : jenis === 1 ? "dikalikan 2" : "berupa bilangan kuadrat berurutan (" + a + "², " + (a + 1) + "², …)";
      function tok(p, v) { return hrf(p) + v; }
      var lanjut = num[3] + (num[3] - num[2]);
      var salah = [tok(pos[4], num[4] + 1), tok(pos[4], num[4] - 1), tok(pos[4] + 1, num[4]), tok(pos[4] - 1, num[4]), tok(pos[4], lanjut), tok(pos[4] + 1, lanjut), tok(pos[3], num[4]), tok(pos[4], num[4] + d)];
      return {
        q: 'Perhatikan deret berikut.<div class="deret">' + [0, 1, 2, 3].map(function (j) { return tok(pos[j], num[j]); }).join(", ") + ", …</div>Suku yang tepat untuk melanjutkan deret tersebut adalah …",
        opts: U.pilihan(r, tok(pos[4], num[4]), salah),
        exp: "Huruf maju " + dp + " langkah dalam abjad (" + pos.slice(0, 4).map(hrf).join(", ") + "), sedangkan angkanya " + ketN + " (" + num.slice(0, 4).join(", ") + "). Suku berikutnya " + tok(pos[4], num[4]) + "."
      };
    });
  });

  reg("deret", "deret-salah", "Bilangan yang menyimpang dari pola", 1, function (r) {
    return ulang(function () {
      var jenis = r.int(0, 2), t = [], i, ket, a, d;
      if (jenis === 0) {
        d = r.pick([3, 4, 6, 7, 8, 9, 11, 12, 13]) * (r.bool(0.3) ? -1 : 1); a = d < 0 ? r.int(95, 150) : r.int(2, 40);
        for (i = 0; i < 7; i++) t.push(a + i * d);
        ket = "setiap suku " + (d > 0 ? "bertambah " : "berkurang ") + Math.abs(d);
      } else if (jenis === 1) {
        d = r.pick([2, 3]); a = r.int(1, 5);
        for (i = 0; i < 7; i++) t.push(a * Math.pow(d, i));
        ket = "setiap suku dikalikan " + d;
      } else {
        var d0 = r.int(1, 5), dd = r.int(1, 4);
        t.push(r.int(1, 15));
        for (i = 0; i < 6; i++) t.push(t[i] + d0 + i * dd);
        ket = "selisih antarsuku bertambah " + dd + " (" + d0 + ", " + (d0 + dd) + ", " + (d0 + 2 * dd) + ", …)";
      }
      /* p = banyak pilihan sebelum jawaban, agar posisi jawaban merata */
      var p = r.int(0, 4), w = r.int(Math.max(1, p), Math.min(5, p + 2));
      var geser = r.pick([-3, -2, -1, 1, 2, 3]) * (jenis === 1 && t[w] > 60 ? r.pick([1, 2, 5]) : 1);
      var tampil = t.slice(); tampil[w] = t[w] + geser;
      if (tampil[w] <= 0 || new Set(tampil).size !== 7) return null;
      var arah = t[1] - t[0];
      if ((tampil[w] - tampil[w - 1]) * arah <= 0 || (tampil[w + 1] - tampil[w]) * arah <= 0) return null;
      var kiri = [], kanan = [];
      for (i = 0; i < w; i++) kiri.push(i);
      for (i = w + 1; i < 7; i++) kanan.push(i);
      var idx = r.sample(kiri, p).concat([w], r.sample(kanan, 4 - p)).sort(function (x, y) { return x - y; });
      return {
        q: 'Pada deret berikut ada satu bilangan yang tidak mengikuti pola.<div class="deret">' + tampil.map(N).join(", ") + "</div>Bilangan tersebut adalah …",
        opts: idx.map(function (j) { return { t: n(tampil[j]), s: j === w ? 5 : 0 }; }),
        exp: "Pola deret: " + ket + ", sehingga deret seharusnya " + t.map(N).join(", ") + ". Bilangan " + n(tampil[w]) + " seharusnya " + n(t[w]) + "."
      };
    });
  });

  var ATURAN_KOTAK = [
    { f: function (a, b, k) { return a * b + k; }, ket: function (k) { return "C = A × B + " + k; }, k: [1, 2, 3, 4, 5] },
    { f: function (a, b, k) { return a * b - k; }, ket: function (k) { return "C = A × B − " + k; }, k: [1, 2, 3, 4, 5] },
    { f: function (a, b, k) { return (a + b) * k; }, ket: function (k) { return "C = (A + B) × " + k; }, k: [2, 3, 4, 5] },
    { f: function (a, b, k) { return k * a + b; }, ket: function (k) { return "C = " + k + " × A + B"; }, k: [2, 3, 4, 5] },
    { f: function (a, b, k) { return a + k * b; }, ket: function (k) { return "C = A + " + k + " × B"; }, k: [2, 3, 4, 5] },
    { f: function (a, b) { return a * a + b; }, ket: function () { return "C = A² + B"; }, k: [0] },
    { f: function (a, b) { return a * b - a - b; }, ket: function () { return "C = A × B − (A + B)"; }, k: [0] },
    { f: function (a, b) { return a * a - b * b; }, ket: function () { return "C = A² − B²"; }, k: [0] },
    /* dua aturan terakhir hanya dipakai untuk menguji tafsiran lain */
    { f: function (a, b) { return a * b; }, k: [0], uji: true },
    { f: function (a, b) { return a + b; }, k: [0], uji: true }
  ];
  reg("deret", "deret-kotak", "Pola bilangan dalam tabel", 1.3, function (r) {
    return ulang(function () {
      var R = r.pick(ATURAN_KOTAK.filter(function (x) { return !x.uji; })), k = r.pick(R.k), baris = [], seen = {};
      while (baris.length < 4) {
        var a = r.int(2, 9), b = r.int(2, 9);
        if (a === b || seen[a + "," + b]) continue;
        seen[a + "," + b] = 1; baris.push([a, b, R.f(a, b, k)]);
      }
      if (baris.some(function (x) { return x[2] <= 0; })) return null;
      var ans = baris[3][2], lain = [];
      /* tolak bila ada aturan lain yang cocok untuk tiga baris contoh tetapi memberi jawaban berbeda */
      var rancu = ATURAN_KOTAK.some(function (X) {
        return X.k.some(function (kk) {
          var cocok = baris.slice(0, 3).every(function (x) { return X.f(x[0], x[1], kk) === x[2]; });
          var v = X.f(baris[3][0], baris[3][1], kk);
          if (!cocok && v > 0) lain.push(v);
          return cocok && v !== ans;
        });
      });
      if (rancu) return null;
      var isi = baris.map(function (x, i) { return [x[0], x[1], i === 3 ? "?" : x[2]]; });
      return {
        q: "Bilangan pada kolom C diperoleh dari bilangan pada kolom A dan B dengan aturan yang sama di setiap baris." + tabel(["A", "B", "C"], isi, "tengah") + "Bilangan yang tepat untuk menggantikan tanda tanya adalah …",
        opts: U.pilihanAngka(r, ans, { salah: r.shuffle(lain).slice(0, 4).concat([R.f(baris[3][1], baris[3][0], k), ans + 1, ans - 1]), bulat: true, min: 1, langkah: 1 }),
        exp: "Aturan yang cocok untuk ketiga baris pertama adalah " + R.ket(k) + ". Untuk A = " + baris[3][0] + " dan B = " + baris[3][1] + " diperoleh C = " + n(ans) + "."
      };
    });
  });

  /* ================= PERBANDINGAN KUANTITATIF ================= */

  var URUT3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], PQR = ["P", "Q", "R"];
  function teksUrut(u) { return u.map(function (i) { return PQR[i]; }).join(" &lt; "); }
  var PANGKAT = [["2<sup>5</sup>", 32], ["3<sup>3</sup>", 27], ["5<sup>2</sup>", 25], ["6<sup>2</sup>", 36], ["2<sup>6</sup>", 64], ["3<sup>4</sup>", 81],
    ["7<sup>2</sup>", 49], ["2<sup>7</sup>", 128], ["5<sup>3</sup>", 125], ["11<sup>2</sup>", 121], ["√900", 30], ["√784", 28], ["√2.025", 45],
    ["4<sup>3</sup> − 9", 55], ["√3.600", 60], ["2<sup>4</sup> × 3", 48], ["10<sup>2</sup>", 100], ["3<sup>5</sup>", 243], ["2<sup>8</sup>", 256],
    ["15<sup>2</sup>", 225], ["6<sup>3</sup>", 216], ["√1.600", 40], ["2<sup>3</sup> × 5", 40], ["√1.156", 34], ["3<sup>3</sup> + 2<sup>3</sup>", 35]];

  reg("pk", "pk-tiga", "Mengurutkan tiga besaran", 2.5, function (r) {
    return ulang(function () {
      var j = r.int(0, 2), isi, awal, exp;
      if (j === 0) {
        var b = r.pick([3, 6, 7, 8, 9, 11, 12, 15, 16]), a = r.int(1, b - 1);
        if (U.gcd(a, b) !== 1) return null;
        var v0 = a / b;
        var v1 = Math.round((v0 + r.pick([-0.06, -0.04, -0.03, -0.02, 0.02, 0.03, 0.04, 0.06])) * 100) / 100;
        var p2 = Math.round((v0 + r.pick([-0.07, -0.05, -0.035, -0.015, 0.015, 0.035, 0.05, 0.07])) * 200) / 2;
        if (v1 <= 0 || p2 <= 0 || v1 >= 1.2 || p2 >= 120) return null;
        var tepat = Math.abs(v0 * 1000 - Math.round(v0 * 1000)) < 1e-9;
        isi = r.shuffle([
          { t: fr(a, b), v: v0, k: (tepat ? " = " : " ≈ ") + n(v0, 3) },
          { t: n(v1), v: v1, k: "" },
          { t: persen(p2), v: p2 / 100, k: " = " + n(p2 / 100) }
        ]);
        awal = "Diketahui P = " + isi[0].t + ", Q = " + isi[1].t + ", dan R = " + isi[2].t + ".";
        exp = "Ubah semuanya ke bentuk desimal: " + isi.map(function (x, i) { return PQR[i] + " = " + x.t + x.k; }).join("; ") + ".";
      } else if (j === 1) {
        var e = r.sample(PANGKAT, 3), nilai = e.map(function (x) { return x[1]; });
        if (Math.max.apply(null, nilai) > 2.2 * Math.min.apply(null, nilai)) return null;
        isi = e.map(function (x) { return { t: x[0], v: x[1] }; });
        awal = "Diketahui P = " + isi[0].t + ", Q = " + isi[1].t + ", dan R = " + isi[2].t + ".";
        exp = "Hitung masing-masing: " + isi.map(function (x, i) { return PQR[i] + " = " + n(x.v); }).join("; ") + ".";
      } else {
        var kg = r.sample([2, 3, 4, 5, 6, 8, 10], 3), dasar = 250 * r.int(44, 64), selisih = r.sample([-750, -500, -250, 0, 250, 500, 750], 3);
        isi = kg.map(function (k, i) { var h = dasar + selisih[i]; return { t: "kemasan " + k + " kg seharga " + U.rp(k * h), v: h, kg: k }; });
        awal = "P, Q, dan R berturut-turut menyatakan harga per kilogram beras pada " + isi[0].t + ", " + isi[1].t + ", dan " + isi[2].t + ".";
        exp = "Bagi harga dengan beratnya: " + isi.map(function (x, i) { return PQR[i] + " = " + U.rp(x.kg * x.v) + " : " + x.kg + " = " + U.rp(x.v); }).join("; ") + ".";
      }
      var urut = [0, 1, 2].sort(function (x, y) { return isi[x].v - isi[y].v; }), kunci = urut.join("");
      if (Math.abs(isi[urut[0]].v - isi[urut[1]].v) < 0.004 || Math.abs(isi[urut[1]].v - isi[urut[2]].v) < 0.004) return null;
      var buang = r.pick(URUT3.filter(function (u) { return u.join("") !== kunci; }));
      return {
        q: awal + " Urutan yang benar dari yang terkecil adalah …",
        opts: URUT3.filter(function (u) { return u !== buang; }).map(function (u) { return { t: teksUrut(u), s: u.join("") === kunci ? 5 : 0 }; }),
        exp: exp + " Jadi, " + teksUrut(urut) + "."
      };
    });
  });

  pk("pk-naikturun", "Naik lalu turun dalam persen", 1.8, function (r) {
    var e = r.pick([[10, 10], [20, 20], [25, 25], [50, 50], [25, 20], [100, 50], [60, 37.5], [20, 10], [10, 20], [50, 40], [40, 25], [30, 20], [20, 25], [50, 30], [10, 5]]);
    var p = e[0], q = e[1], f = (100 + p) * (100 - q) / 100;
    var skin = r.pick([
      ["Harga sebuah barang dinaikkan " + persen(p) + ", kemudian harga baru itu diturunkan " + persen(q) + ".", "harga semula", "harga akhir"],
      ["Honor seorang tenaga kontrak naik " + persen(p) + ", lalu pada tahun berikutnya dipotong " + persen(q) + " dari honor barunya.", "honor semula", "honor setelah pemotongan"],
      ["Panjang sebuah persegi panjang ditambah " + persen(p) + ", sedangkan lebarnya dikurangi " + persen(q) + ".", "luas semula", "luas sekarang"]
    ]);
    return {
      info: skin[0] + " Nilai x adalah " + skin[1] + " dan y adalah " + skin[2] + ".",
      rel: banding(100, f), d: "x = 2y",
      exp: "Misalkan nilai semula 100. Setelah bertambah " + persen(p) + " menjadi " + (100 + p) + ", lalu berkurang " + persen(q) + " menjadi " + (100 + p) + " × " + persen(100 - q) + " = " + n(f) + ". " +
        (Math.abs(f - 100) < 1e-9 ? "Nilai akhirnya sama dengan nilai semula." : "Nilai akhirnya " + (f < 100 ? "lebih kecil" : "lebih besar") + " daripada nilai semula, berapa pun nilai awalnya.")
    };
  });

  pk("pk-promo", "Membandingkan dua promo", 1.8, function (r) {
    if (r.bool()) {
      var DS = [10, 20, 25, 30, 40, 50], d2 = r.pick(DS), d3 = r.pick(DS), sisa = (100 - d2) * (100 - d3) / 100, mode = r.int(0, 2);
      var d1 = mode === 0 ? 100 - sisa : mode === 1 ? d2 + d3 : d2 + d3 - r.pick([5, 10, 15]);
      if (d1 % 1 !== 0 || d1 <= 0 || d1 > 75) return null;
      return {
        info: "Dua toko menjual barang yang sama dengan harga awal yang sama. Toko A memberi diskon " + d1 + "%. Toko B memberi diskon " + d2 + "%, lalu diskon tambahan " + d3 + "% dari harga setelah diskon pertama. Nilai x adalah harga yang dibayar di Toko A dan y adalah harga yang dibayar di Toko B.",
        rel: banding(100 - d1, sisa), d: "x = 2y",
        exp: "Misalkan harga awal 100. Di Toko A dibayar " + (100 - d1) + ". Di Toko B dibayar " + (100 - d2) + " × " + (100 - d3) + "% = " + n(sisa) + ". Diskon bertingkat tidak sama dengan jumlah kedua diskon."
      };
    }
    var beli = r.pick([2, 3]), q = r.pick(beli === 2 ? [25, 30, 35, 40, 50] : [20, 25, 30, 40]), total = beli + 1, x = beli * 100, y = total * (100 - q);
    return {
      info: "Untuk memperoleh " + total + " barang yang sama tersedia dua promo. Promo pertama: beli " + beli + " gratis 1. Promo kedua: diskon " + q + "% untuk setiap barang. Nilai x adalah jumlah yang dibayar dengan promo pertama dan y adalah jumlah yang dibayar dengan promo kedua.",
      rel: banding(x, y), d: "x = 2y",
      exp: "Misalkan harga satu barang 100. Dengan promo pertama dibayar " + beli + " × 100 = " + x + ". Dengan promo kedua dibayar " + total + " × " + (100 - q) + " = " + y + "."
    };
  });

  pk("pk-jumlah", "Jumlah bilangan berpola", 1.5, function (r) {
    var k = r.int(6, 20), j = r.int(0, 2), x, y, info, exp;
    if (j === 0) {
      var m = k + r.pick([-1, 0, 0, 1]);
      x = k * k; y = m * m;
      info = "Nilai x adalah jumlah " + k + " bilangan ganjil positif pertama, sedangkan y = " + m + "<sup>2</sup>.";
      exp = "Jumlah n bilangan ganjil positif pertama selalu n², sehingga x = " + k + "² = " + x + ", sedangkan y = " + m + "² = " + y + ".";
    } else if (j === 1) {
      x = k * (k + 1) / 2; y = x + r.pick([-k, -5, 0, 0, 5, k]);
      info = "Nilai x adalah jumlah semua bilangan bulat dari 1 sampai " + k + ", sedangkan y = " + n(y) + ".";
      exp = "1 + 2 + … + " + k + " = " + fr(k + " × " + (k + 1), 2) + " = " + x + ", sedangkan y = " + n(y) + ".";
    } else {
      x = k * (k + 1); y = x + r.pick([-k, -2, 0, 0, 2, k]);
      info = "Nilai x adalah jumlah " + k + " bilangan genap positif pertama, sedangkan y = " + n(y) + ".";
      exp = "2 + 4 + … + " + (2 * k) + " = 2 × (1 + 2 + … + " + k + ") = " + k + " × " + (k + 1) + " = " + x + ", sedangkan y = " + n(y) + ".";
    }
    return { info: info, rel: banding(x, y), kasus: [[x, y]], exp: exp };
  });

  pk("pk-rantai", "Hubungan dari keterangan berantai", 1.8, function (r) {
    var nm = r.sample(U.NAMA, 4), a = nm[0], b = nm[1], c = nm[2], d = nm[3], j = r.int(0, 4);
    var S = r.pick([
      { lebih: "lebih tua daripada", x: "umur" }, { lebih: "lebih tinggi daripada", x: "tinggi badan" },
      { lebih: "memperoleh nilai lebih tinggi daripada", x: "nilai" }, { lebih: "menempuh jarak lebih jauh daripada", x: "jarak yang ditempuh" }
    ]);
    function k(p, q) { return p + " " + S.lebih + " " + q + "."; }
    var ket, rel, exp;
    if (j === 0) { ket = [k(a, c), k(c, b)]; rel = ">"; exp = a + " di atas " + c + ", dan " + c + " di atas " + b + ", sehingga " + a + " pasti di atas " + b + "."; }
    else if (j === 1) { ket = [k(c, a), k(b, c)]; rel = "<"; exp = b + " di atas " + c + ", dan " + c + " di atas " + a + ", sehingga " + a + " pasti di bawah " + b + "."; }
    else if (j === 2) { ket = [k(a, c), k(b, c)]; rel = "?"; exp = a + " dan " + b + " sama-sama hanya dibandingkan dengan " + c + ". Tidak ada keterangan yang membandingkan keduanya secara langsung maupun berantai."; }
    else if (j === 3) { ket = [k(a, c), k(d, b), k(c, d)]; rel = ">"; exp = "Urutannya " + a + ", " + c + ", " + d + ", " + b + " dari yang teratas, sehingga " + a + " pasti di atas " + b + "."; }
    else { ket = [k(a, c), k(d, b), k(d, c)]; rel = "?"; exp = a + " dan " + d + " sama-sama di atas " + c + ", sedangkan " + b + " hanya diketahui di bawah " + d + ". Kedudukan " + a + " terhadap " + b + " tidak dapat dirangkai dari keterangan itu."; }
    return {
      info: ket.join(" ") + " Nilai x adalah " + S.x + " " + a + " dan y adalah " + S.x + " " + b + ".",
      rel: rel, d: "x = 2y", exp: exp
    };
  });

  var SIFAT = [
    { syarat: "a &gt; b &gt; 0 dan c &lt; 0",
      benar: ["ac &lt; bc", "a − c &gt; b − c", fr("a", "c") + " &lt; " + fr("b", "c"), "a + c &gt; b + c"],
      salah: ["ac &gt; bc", "a + c &lt; b + c", "a<sup>2</sup> &lt; b<sup>2</sup>", "c − a &gt; c − b", fr(1, "a") + " &gt; " + fr(1, "b"), fr("a", "c") + " &gt; " + fr("b", "c")],
      ket: "Mengalikan atau membagi kedua ruas pertidaksamaan dengan bilangan negatif membalik tandanya, sedangkan menambah atau mengurangi bilangan yang sama tidak mengubah tandanya." },
    { syarat: "x &lt; 0 &lt; y",
      benar: ["xy &lt; 0", "x − y &lt; 0", "y − x &gt; 0", fr("x", "y") + " &lt; 0"],
      salah: ["x + y &gt; 0", "x<sup>2</sup> &lt; y<sup>2</sup>", "xy &gt; 0", "y − x &lt; 0", fr("x", "y") + " &gt; 0", "x + y &lt; 0"],
      ket: "Hasil kali dan hasil bagi bilangan negatif dengan bilangan positif selalu negatif, dan bilangan negatif dikurangi bilangan positif selalu negatif. Tanda x + y serta perbandingan x² dan y² bergantung pada besar kedua bilangan." },
    { syarat: "0 &lt; a &lt; 1",
      benar: ["a<sup>2</sup> &lt; a", fr(1, "a") + " &gt; 1", "√a &gt; a", "a<sup>3</sup> &lt; a<sup>2</sup>"],
      salah: ["a<sup>2</sup> &gt; a", fr(1, "a") + " &lt; 1", "a<sup>3</sup> &gt; a<sup>2</sup>", "2a &gt; 2", "√a &lt; a", "a − 1 &gt; 0"],
      ket: "Untuk bilangan di antara 0 dan 1, memangkatkan memperkecil nilainya, sedangkan mengakarkan dan membalik memperbesar nilainya. Coba a = 0,25: a² = 0,0625; √a = 0,5; dan 1 : a = 4." },
    { syarat: "a &lt; b &lt; 0",
      benar: ["a<sup>2</sup> &gt; b<sup>2</sup>", "ab &gt; 0", fr(1, "a") + " &gt; " + fr(1, "b"), "a + b &lt; 0"],
      salah: ["a<sup>2</sup> &lt; b<sup>2</sup>", "ab &lt; 0", fr("a", "b") + " &lt; 1", "a − b &gt; 0", fr(1, "a") + " &lt; " + fr(1, "b"), "a + b &gt; 0"],
      ket: "Coba a = −4 dan b = −2: a² = 16 lebih besar daripada b² = 4, ab = 8 positif, 1 : a = −0,25 lebih besar daripada 1 : b = −0,5, dan a + b = −6 negatif." },
    { syarat: "x &gt; 1",
      benar: ["x<sup>2</sup> &gt; x", fr(1, "x") + " &lt; 1", "√x &lt; x", "x<sup>3</sup> &gt; x<sup>2</sup>"],
      salah: ["x<sup>2</sup> &lt; x", fr(1, "x") + " &gt; 1", "√x &gt; x", "x − 1 &lt; 0", "x<sup>3</sup> &lt; x<sup>2</sup>", "2x &lt; x + 1"],
      ket: "Untuk bilangan yang lebih besar dari 1, memangkatkan memperbesar nilainya, sedangkan mengakarkan dan membalik memperkecil nilainya. Coba x = 4: x² = 16; √x = 2; dan 1 : x = 0,25." },
    { syarat: "n adalah bilangan bulat ganjil",
      benar: ["n<sup>2</sup> + 1 adalah bilangan genap", "3n adalah bilangan ganjil", "n(n + 1) adalah bilangan genap", "n + 2 adalah bilangan ganjil"],
      salah: ["n + 1 adalah bilangan ganjil", "2n adalah bilangan ganjil", "n<sup>2</sup> adalah bilangan genap", "n + 2 adalah bilangan genap", "3n + 1 adalah bilangan ganjil", "n<sup>3</sup> adalah bilangan genap"],
      ket: "Ganjil × ganjil = ganjil, ganjil + ganjil = genap, dan ganjil + genap = ganjil. Hasil kali dua bilangan berurutan selalu genap." },
    { syarat: "a adalah bilangan bulat genap dan b adalah bilangan bulat ganjil",
      benar: ["a + b adalah bilangan ganjil", "ab adalah bilangan genap", "a<sup>2</sup> + b adalah bilangan ganjil", "3a + 2b adalah bilangan genap"],
      salah: ["a + b adalah bilangan genap", "ab adalah bilangan ganjil", "a + 2b adalah bilangan ganjil", "b<sup>2</sup> adalah bilangan genap", "a − b adalah bilangan genap", "2a + b adalah bilangan genap"],
      ket: "Genap ± ganjil = ganjil, genap × bilangan apa pun = genap, dan ganjil × ganjil = ganjil." }
  ];
  reg("pk", "pk-sifat", "Pernyataan yang pasti benar", 2, function (r) {
    var s = r.pick(SIFAT), benar = r.pick(s.benar);
    return {
      q: "Jika " + s.syarat + ", pernyataan yang pasti benar adalah …",
      opts: U.pilihan(r, benar, s.salah),
      exp: s.ket + " Jadi, pernyataan yang pasti benar: " + benar + "."
    };
  });

  /* ================= SOAL CERITA ================= */

  reg("cerita", "cerita-campuran", "Campuran dan larutan", 2, function (r) {
    return ulang(function () {
      var j = r.int(0, 2);
      if (j === 0) {
        var v1 = r.int(2, 12), v2 = r.int(2, 12), k1 = r.pick([10, 15, 20, 25, 30]), k2 = r.pick([40, 45, 50, 60, 70, 80]);
        var kad = (v1 * k1 + v2 * k2) / (v1 + v2), zat = r.pick(["gula", "garam", "alkohol"]);
        if (v1 === v2 || kad % 1 !== 0) return null;
        var zatnya = (v1 * k1 + v2 * k2) / 100;
        return {
          q: "Sebanyak " + v1 + " liter larutan " + zat + " berkadar " + k1 + "% dicampur dengan " + v2 + " liter larutan " + zat + " berkadar " + k2 + "%. Kadar " + zat + " dalam campuran tersebut adalah …",
          opts: U.pilihanAngka(r, kad, { fmt: persen, salah: [(k1 + k2) / 2, (v2 * k1 + v1 * k2) / (v1 + v2)].filter(function (v) { return (v * 2) % 1 === 0; }), min: 1, langkah: r.pick([1, 2, 5]) }),
          exp: "Banyak " + zat + " = " + k1 + "% × " + v1 + " + " + k2 + "% × " + v2 + " = " + n(v1 * k1 / 100) + " + " + n(v2 * k2 / 100) + " = " + n(zatnya) + " liter. Volume campuran " + (v1 + v2) + " liter, sehingga kadarnya " + n(zatnya) + " : " + (v1 + v2) + " = " + kad + "%. Kadar campuran bukan rata-rata biasa dari kedua kadar karena volumenya berbeda."
        };
      }
      if (j === 1) {
        var V = r.int(2, 24), k = r.pick([20, 25, 30, 40, 50, 60]), kb = r.pick([5, 10, 12, 15, 20, 25, 30]);
        var air = V * k / kb - V;
        if (kb >= k || air % 1 !== 0 || air > 60 || (V * k) % 100 !== 0 && (V * k) % 10 !== 0) return null;
        return {
          q: "Sebanyak " + V + " liter larutan garam berkadar " + k + "% akan diencerkan dengan air hingga kadarnya menjadi " + kb + "%. Banyak air yang harus ditambahkan adalah … liter.",
          opts: U.pilihanAngka(r, air, { salah: [V * k / kb, V * (k - kb) / 100, V], bulat: true, min: 1, langkah: r.pick([1, 2]) }),
          exp: "Banyak garam tidak berubah, yaitu " + k + "% × " + V + " = " + n(V * k / 100) + " liter. Agar kadarnya " + kb + "%, volume larutan harus " + n(V * k / 100) + " : " + kb + "% = " + n(V * k / kb) + " liter. Air yang ditambahkan = " + n(V * k / kb) + " − " + V + " = " + air + " liter."
        };
      }
      var m1 = r.int(2, 12), m2 = r.int(2, 12), h1 = 500 * r.int(20, 28), h2 = h1 + 500 * r.int(2, 8), hc = (m1 * h1 + m2 * h2) / (m1 + m2), bahan = r.pick(["beras", "kopi", "gula aren"]);
      if (m1 === m2 || hc % 100 !== 0) return null;
      return {
        q: "Seorang pedagang mencampur " + m1 + " kg " + bahan + " seharga " + U.rp(h1) + " per kg dengan " + m2 + " kg " + bahan + " seharga " + U.rp(h2) + " per kg. Agar tidak untung dan tidak rugi, campuran itu harus dijual dengan harga … per kg.",
        opts: U.pilihanAngka(r, hc, { fmt: U.rp, salah: [(h1 + h2) / 2, (m2 * h1 + m1 * h2) / (m1 + m2)], bulat: true, min: 1000, langkah: r.pick([100, 200, 500]) }),
        exp: "Modal seluruhnya = " + m1 + " × " + U.rp(h1) + " + " + m2 + " × " + U.rp(h2) + " = " + U.rp(m1 * h1 + m2 * h2) + ". Berat campuran " + (m1 + m2) + " kg, sehingga harga impasnya " + U.rp(m1 * h1 + m2 * h2) + " : " + (m1 + m2) + " = " + U.rp(hc) + " per kg."
      };
    });
  });

  reg("cerita", "cerita-pipa", "Mengisi dan mengosongkan bak", 2, function (r) {
    return ulang(function () {
      var wadah = r.pick(["bak penampungan", "kolam", "tangki air"]);
      if (r.bool(0.55)) {
        var a = r.int(3, 20), b = r.int(3, 30), c = r.int(4, 40);
        var pemb = b * c + a * c - a * b;
        if (a === b || pemb <= 0 || (a * b * c) % pemb !== 0) return null;
        var T = a * b * c / pemb;
        if (T > 40 || T === a || T === b) return null;
        return {
          q: "Pipa A dapat mengisi " + wadah + " kosong hingga penuh dalam " + a + " jam dan pipa B dalam " + b + " jam. Saluran pembuangan dapat mengosongkan " + wadah + " yang penuh dalam " + c + " jam. Jika kedua pipa dan saluran pembuangan dibuka bersamaan saat " + wadah + " kosong, " + wadah + " itu akan penuh dalam … jam.",
          opts: U.pilihanAngka(r, T, { salah: [a + b - c, Math.abs(c - a), Math.round(a * b / (a + b)), Math.min(a, b)], bulat: true, min: 1, langkah: 1 }),
          exp: "Dalam 1 jam terisi " + fr(1, a) + " + " + fr(1, b) + " − " + fr(1, c) + " = " + fr(1, T) + " bagian, sehingga " + wadah + " penuh dalam " + T + " jam."
        };
      }
      var p = r.int(2, 12), q = p + r.int(1, 6);
      if ((p * q) % (q - p) !== 0) return null;
      var x = p * q / (q - p);
      if (x > 90) return null;
      return {
        q: "Sebuah pompa biasanya mengisi " + wadah + " kosong hingga penuh dalam " + p + " jam. Karena ada kebocoran di dasar " + wadah + ", pengisian memerlukan " + q + " jam. Jika pompa dimatikan saat " + wadah + " penuh, kebocoran itu akan mengosongkannya dalam … jam.",
        opts: U.pilihanAngka(r, x, { salah: [q - p, p + q, p * q], bulat: true, min: 1, langkah: r.pick([1, 2, 3]) }),
        exp: "Laju bocor per jam = " + fr(1, p) + " − " + fr(1, q) + " = " + fr(q - p, p * q) + (q - p === 1 ? "" : " = " + fr(1, x)) + " bagian, sehingga " + wadah + " yang penuh akan kosong dalam " + x + " jam."
      };
    });
  });

  reg("cerita", "cerita-arus", "Perahu dan arus sungai", 1.5, function (r) {
    return ulang(function () {
      var t1 = r.int(2, 5), t2 = t1 + r.int(1, 3), D = U.lcm(t1, t2) * r.int(1, 6), hilir = D / t1, hulu = D / t2;
      if ((hilir + hulu) % 2 !== 0 || hulu < 4 || hilir > 40) return null;
      var v = (hilir + hulu) / 2, c = (hilir - hulu) / 2, tanyaArus = c >= 3 && r.bool();
      return {
        q: "Sebuah perahu motor menempuh " + D + " km searah arus sungai dalam " + t1 + " jam, lalu kembali melawan arus ke tempat semula dalam " + t2 + " jam. Kecepatan " + (tanyaArus ? "arus sungai" : "perahu di air tenang") + " adalah … km/jam.",
        opts: U.pilihanAngka(r, tanyaArus ? c : v, { salah: tanyaArus ? [v, hilir - hulu, hulu] : [c, hilir, hulu, hilir + hulu], bulat: true, min: 1, langkah: 1 }),
        exp: "Kecepatan searah arus = " + D + " : " + t1 + " = " + hilir + " km/jam dan kecepatan melawan arus = " + D + " : " + t2 + " = " + hulu + " km/jam. Kecepatan perahu di air tenang = (" + hilir + " + " + hulu + ") : 2 = " + v + " km/jam, sedangkan kecepatan arus = (" + hilir + " − " + hulu + ") : 2 = " + c + " km/jam."
      };
    });
  });

  var HARI7 = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  reg("cerita", "cerita-kpk", "Kelipatan dan faktor persekutuan", 2, function (r) {
    return ulang(function () {
      var j = r.int(0, 2);
      if (j < 2) {
        var s = r.sample([2, 3, 4, 5, 6, 8, 9, 10, 12, 15], 3).sort(function (a, b) { return a - b; }), L = U.lcm(U.lcm(s[0], s[1]), s[2]);
        if (L > 180 || L === s[2]) return null;
        var org = r.sample(U.NAMA, 3);
        var awal = org[0] + " mendapat giliran jaga malam setiap " + s[0] + " hari sekali, " + org[1] + " setiap " + s[1] + " hari sekali, dan " + org[2] + " setiap " + s[2] + " hari sekali. ";
        var dasar = "Mereka berjaga bersama lagi setelah KPK dari " + s.join(", ") + ", yaitu " + L + " hari";
        if (j === 0) {
          return {
            q: awal + "Hari ini mereka bertiga berjaga bersama. Mereka akan berjaga bersama lagi untuk pertama kalinya … hari kemudian.",
            opts: U.pilihanAngka(r, L, { salah: [s[0] * s[1] * s[2], s[0] + s[1] + s[2], L / 2, L * 2, s[1] * s[2]], bulat: true, min: 1, langkah: r.pick([2, 3, 6]) }),
            exp: dasar + "."
          };
        }
        var h0 = r.int(0, 6), h1 = (h0 + L) % 7;
        var lain = r.sample([0, 1, 2, 3, 4, 5, 6].filter(function (x) { return x !== h1; }), 4);
        return {
          q: awal + "Pada suatu hari " + HARI7[h0] + " mereka bertiga berjaga bersama. Mereka akan berjaga bersama lagi untuk pertama kalinya pada hari …",
          opts: lain.concat([h1]).sort(function (a, b) { return a - b; }).map(function (x) { return { t: HARI7[x], s: x === h1 ? 5 : 0 }; }),
          exp: dasar + ". " + L + " hari = " + Math.floor(L / 7) + " minggu" + (L % 7 ? " lebih " + (L % 7) + " hari, sehingga jatuh " + (L % 7) + " hari setelah " + HARI7[h0] + ", yaitu hari " + HARI7[h1] + "." : " tepat, sehingga jatuh pada hari yang sama, yaitu " + HARI7[h1] + ".")
        };
      }
      var g = r.pick([4, 6, 8, 9, 12, 15, 18, 24]), m = r.sample([2, 3, 4, 5, 7, 9], 3);
      if (U.gcd(U.gcd(m[0], m[1]), m[2]) !== 1) return null;
      var isi = m.map(function (x) { return x * g; }), tanyaPaket = r.bool(0.6);
      return {
        q: "Panitia memiliki " + isi[0] + " buku tulis, " + isi[1] + " pulpen, dan " + isi[2] + " penggaris yang akan dikemas ke dalam paket-paket dengan isi yang sama tanpa sisa. Jika paket dibuat sebanyak mungkin, " + (tanyaPaket ? "banyak paket yang terbentuk adalah …" : "banyak pulpen dalam setiap paket adalah …"),
        opts: U.pilihanAngka(r, tanyaPaket ? g : m[1], { salah: tanyaPaket ? [g / 2, g / 3, m[0], g * 2, U.gcd(isi[0], isi[1])] : [m[0], m[2], g, m[1] * 2], bulat: true, min: 1, langkah: 1 }),
        exp: "Banyak paket terbanyak = FPB dari " + isi.join(", ") + ", yaitu " + g + ". Setiap paket berisi " + m[0] + " buku tulis, " + m[1] + " pulpen, dan " + m[2] + " penggaris."
      };
    });
  });

  reg("cerita", "cerita-tarif", "Tarif bertingkat", 2, function (r) {
    var j = r.int(0, 2);
    if (j === 0) {
      var T1 = 1000 * r.int(3, 6), T2 = 1000 * r.int(1, 2), masuk = 60 * r.int(7, 11) + r.pick([0, 10, 15, 20, 40, 45]), lama = 60 * r.int(2, 7) + r.pick([5, 10, 20, 25, 35, 50]);
      var jam = Math.ceil(lama / 60), biaya = T1 + (jam - 1) * T2;
      return {
        q: "Tarif parkir di sebuah gedung adalah " + U.rp(T1) + " untuk satu jam pertama dan " + U.rp(T2) + " untuk setiap jam berikutnya. Waktu parkir yang kurang dari satu jam dihitung satu jam. Sebuah mobil masuk pukul " + U.jam(masuk) + " dan keluar pukul " + U.jam(masuk + lama) + ". Biaya parkir yang harus dibayar adalah …",
        opts: U.pilihanAngka(r, biaya, { fmt: U.rp, salah: [T1 + (jam - 2) * T2, jam * T1, T1 + jam * T2, jam * T2], bulat: true, min: 1000, langkah: T2 }),
        exp: "Lama parkir " + durasi(lama / 60) + ", dibulatkan ke atas menjadi " + jam + " jam. Biaya = " + U.rp(T1) + " + " + (jam - 1) + " × " + U.rp(T2) + " = " + U.rp(biaya) + "."
      };
    }
    if (j === 1) {
      var a = 500 * r.int(3, 6), b = a + 500 * r.int(1, 3), c = b + 500 * r.int(1, 4), beban = 1000 * r.pick([5, 8, 10, 12]), u = r.int(22, 38);
      var tagih = beban + 10 * a + 10 * b + (u - 20) * c;
      return {
        q: "Tarif air bersih di sebuah kota adalah " + U.rp(a) + " per m³ untuk 10 m³ pertama, " + U.rp(b) + " per m³ untuk 10 m³ berikutnya, dan " + U.rp(c) + " per m³ untuk pemakaian selebihnya, ditambah biaya beban " + U.rp(beban) + " per bulan. Tagihan sebuah rumah yang memakai " + u + " m³ air dalam sebulan adalah …",
        opts: U.pilihanAngka(r, tagih, { fmt: U.rp, salah: [tagih - beban, beban + u * c, beban + u * a, beban + 10 * a + 10 * b + u * c], bulat: true, min: 1000, langkah: r.pick([1000, 2000, 5000]) }),
        exp: "10 m³ pertama: " + U.rp(10 * a) + ". 10 m³ berikutnya: " + U.rp(10 * b) + ". Sisanya " + (u - 20) + " m³ × " + U.rp(c) + " = " + U.rp((u - 20) * c) + ". Ditambah biaya beban " + U.rp(beban) + ", tagihannya " + U.rp(tagih) + "."
      };
    }
    var buka = 500 * r.int(12, 20), perKm = 500 * r.int(7, 12), km = r.int(6, 24), total = buka + (km - 1) * perKm;
    return {
      q: "Tarif sebuah taksi adalah " + U.rp(buka) + " untuk 1 km pertama dan " + U.rp(perKm) + " untuk setiap km berikutnya. Ongkos perjalanan sejauh " + km + " km adalah …",
      opts: U.pilihanAngka(r, total, { fmt: U.rp, salah: [buka + km * perKm, km * perKm, km * buka], bulat: true, min: 1000, langkah: perKm }),
      exp: "1 km pertama " + U.rp(buka) + ", sisanya " + (km - 1) + " km × " + U.rp(perKm) + " = " + U.rp((km - 1) * perKm) + ". Ongkos seluruhnya " + U.rp(total) + "."
    };
  });

  var TEMPAT = ["Sukamaju", "Mekarsari", "Wonorejo", "Tanjung", "Cempaka", "Margahayu", "Karanganyar", "Tegalsari", "Purwosari", "Sidomulyo"];
  var TABEL_SKIN = [
    { kol: "Kecamatan", apa: "pemohon KTP elektronik" }, { kol: "Puskesmas", apa: "kunjungan pasien" },
    { kol: "Kelurahan", apa: "pengaduan warga" }, { kol: "Desa wisata", apa: "wisatawan" }, { kol: "Perpustakaan", apa: "peminjaman buku" }
  ];
  reg("cerita", "cerita-tabel", "Membaca tabel data", 2.5, function (r) {
    return ulang(function () {
      var sk = r.pick(TABEL_SKIN), nm = r.sample(TEMPAT, 5), th = r.int(2023, 2025);
      var pc = r.sample([5, 8, 10, 12, 15, 20, 25, 30, 40, 50], 5), dasar = nm.map(function () { return 100 * r.int(2, 20); });
      var baru = dasar.map(function (d, i) { return d * (100 + pc[i]) / 100; }), naik = baru.map(function (b, i) { return b - dasar[i]; });
      var iP = pc.indexOf(Math.max.apply(null, pc)), iN = naik.indexOf(Math.max.apply(null, naik));
      if (naik.filter(function (v) { return v === naik[iN]; }).length > 1) return null;
      var tb = "Tabel berikut menunjukkan jumlah " + sk.apa + " dalam dua tahun." +
        tabel([sk.kol, String(th), String(th + 1)], nm.map(function (x, i) { return [x, n(dasar[i]), n(baru[i])]; }));
      var j = r.int(0, 2), tot0 = jumlah(dasar), tot1 = jumlah(baru);
      if (j === 0) {
        if (iP === iN) return null;
        return {
          q: tb + sk.kol + " dengan persentase kenaikan terbesar adalah …",
          opts: nm.map(function (x, i) { return { t: x, s: i === iP ? 5 : 0 }; }),
          exp: "Persentase kenaikan = kenaikan : jumlah awal. " + nm.map(function (x, i) { return x + ": " + n(naik[i]) + " : " + n(dasar[i]) + " = " + pc[i] + "%"; }).join("; ") + ". Yang terbesar adalah " + nm[iP] + ", walaupun kenaikan terbanyak dalam jumlah terjadi di " + nm[iN] + "."
        };
      }
      if (j === 1) {
        return {
          q: tb + "Kenaikan jumlah " + sk.apa + " seluruhnya dari tahun " + th + " ke tahun " + (th + 1) + " adalah …",
          opts: U.pilihanAngka(r, tot1 - tot0, { salah: [naik[iN], tot1 - tot0 - naik[0], tot1 - tot0 + naik[1]], bulat: true, min: 1, langkah: r.pick([10, 20, 50]) }),
          exp: "Jumlah tahun " + th + " = " + n(tot0) + " dan jumlah tahun " + (th + 1) + " = " + n(tot1) + ". Kenaikannya " + n(tot1) + " − " + n(tot0) + " = " + n(tot1 - tot0) + "."
        };
      }
      if (tot1 % 5 !== 0) return null;
      return {
        q: tb + "Rata-rata jumlah " + sk.apa + " per " + sk.kol.toLowerCase() + " pada tahun " + (th + 1) + " adalah …",
        opts: U.pilihanAngka(r, tot1 / 5, { salah: [tot0 / 5, tot1 / 4, baru.slice().sort(function (x, y) { return x - y; })[2]], bulat: true, min: 1, langkah: r.pick([5, 10, 20]) }),
        exp: "Jumlah seluruhnya pada tahun " + (th + 1) + " = " + baru.map(N).join(" + ") + " = " + n(tot1) + ". Rata-ratanya " + n(tot1) + " : 5 = " + n(tot1 / 5) + "."
      };
    });
  });

  reg("cerita", "cerita-gaji", "Gaji, tunjangan, dan potongan", 2, function (r) {
    return ulang(function () {
      var j = r.int(0, 2), nm = r.pick(U.NAMA);
      if (j === 0) {
        var G = 100000 * r.int(28, 80), t = r.pick([20, 25, 30, 40, 50]), p = r.pick([2, 4, 5, 8, 10]);
        var kotor = G * (100 + t) / 100, bersih = kotor * (100 - p) / 100;
        if (bersih % 1000 !== 0) return null;
        return {
          q: nm + " menerima gaji pokok " + U.rp(G) + " per bulan dan tunjangan sebesar " + t + "% dari gaji pokok. Dari jumlah gaji pokok dan tunjangan itu dipotong iuran " + p + "%. Penghasilan bersih " + nm + " per bulan adalah …",
          opts: U.pilihanAngka(r, bersih, { fmt: U.rp, salah: [G * (100 + t - p) / 100, kotor, G * (100 - p) / 100], bulat: true, min: 1000, langkah: r.pick([10000, 20000, 50000]) }),
          exp: "Gaji pokok dan tunjangan = " + U.rp(G) + " + " + t + "% × " + U.rp(G) + " = " + U.rp(kotor) + ". Potongan = " + p + "% × " + U.rp(kotor) + " = " + U.rp(kotor * p / 100) + ". Penghasilan bersih = " + U.rp(bersih) + "."
        };
      }
      if (j === 1) {
        var p2 = r.pick([5, 10, 15, 20, 25]), kotor2 = 100000 * r.int(30, 120), terima = kotor2 * (100 - p2) / 100;
        if (terima % 1000 !== 0) return null;
        return {
          q: "Setelah dipotong pajak " + p2 + "%, honor yang diterima " + nm + " adalah " + U.rp(terima) + ". Honor " + nm + " sebelum dipotong pajak adalah …",
          opts: U.pilihanAngka(r, kotor2, { fmt: U.rp, salah: [terima * (100 + p2) / 100, terima + p2 * 10000], bulat: true, min: 1000, langkah: r.pick([50000, 100000]) }),
          exp: "Honor yang diterima = " + (100 - p2) + "% dari honor kotor, sehingga honor kotor = " + U.rp(terima) + " × 100 : " + (100 - p2) + " = " + U.rp(kotor2) + ". Menambahkan " + p2 + "% dari honor bersih memberi hasil yang keliru."
        };
      }
      var upah = 5000 * r.int(4, 12), normal = r.pick([35, 40]), lembur = r.int(4, 12), total = upah * normal + upah * 1.5 * lembur;
      return {
        q: "Upah seorang pekerja harian lepas " + U.rp(upah) + " per jam untuk " + normal + " jam pertama dalam seminggu. Jam kerja selebihnya dihitung sebagai lembur dengan upah 1,5 kali upah biasa. Jika dalam seminggu ia bekerja " + (normal + lembur) + " jam, upah yang diterimanya adalah …",
        opts: U.pilihanAngka(r, total, { fmt: U.rp, salah: [upah * (normal + lembur), upah * 1.5 * (normal + lembur), upah * normal + upah * lembur * 2], bulat: true, min: 1000, langkah: r.pick([10000, 15000, 25000]) }),
        exp: "Upah biasa = " + normal + " × " + U.rp(upah) + " = " + U.rp(upah * normal) + ". Upah lembur = " + lembur + " × 1,5 × " + U.rp(upah) + " = " + U.rp(upah * 1.5 * lembur) + ". Jumlahnya " + U.rp(total) + "."
      };
    });
  });

  reg("cerita", "cerita-keliling", "Luas dan keliling dalam konteks", 2, function (r) {
    return ulang(function () {
      var j = r.int(0, 3), p = r.int(12, 40), l = r.int(6, p - 2);
      if (j === 0) {
        var w = r.int(1, 3), luas = (p + 2 * w) * (l + 2 * w) - p * l;
        return {
          q: "Sebuah taman berbentuk persegi panjang berukuran " + p + " m × " + l + " m. Di sekeliling taman, di bagian luarnya, dibuat jalan setapak selebar " + w + " m. Luas jalan setapak tersebut adalah … m².",
          opts: U.pilihanAngka(r, luas, { salah: [2 * w * (p + l), w * (p + l), (p + w) * (l + w) - p * l, (p + 2 * w) * (l + 2 * w)], bulat: true, min: 1, langkah: r.pick([2, 4, 2 * w]) }),
          exp: "Ukuran taman beserta jalan = (" + p + " + 2 × " + w + ") m × (" + l + " + 2 × " + w + ") m = " + (p + 2 * w) + " m × " + (l + 2 * w) + " m, luasnya " + n((p + 2 * w) * (l + 2 * w)) + " m². Luas taman " + n(p * l) + " m², sehingga luas jalan = " + n(luas) + " m²."
        };
      }
      if (j === 1) {
        var jarak = r.pick([2, 3, 4, 5, 6]), kel = 2 * (p + l);
        if (kel % jarak !== 0) return null;
        return {
          q: "Sebidang tanah berbentuk persegi panjang berukuran " + p + " m × " + l + " m akan dipagari. Tiang pagar dipasang di sekeliling tanah dengan jarak antartiang " + jarak + " m. Banyak tiang yang diperlukan adalah …",
          opts: U.pilihanAngka(r, kel / jarak, { salah: [kel / jarak + 1, (p + l) / jarak, kel / jarak + 4, kel / jarak - 1], bulat: true, min: 1, langkah: 1 }),
          exp: "Keliling tanah = 2 × (" + p + " + " + l + ") = " + kel + " m. Karena tiang dipasang melingkar dan kembali ke tiang pertama, banyak tiang = " + kel + " : " + jarak + " = " + (kel / jarak) + ", tanpa perlu ditambah satu."
        };
      }
      if (j === 2) {
        var D = 10 * r.int(6, 40), jr = r.pick([4, 5, 8, 10]);
        if (D % jr !== 0) return null;
        var bnyk = 2 * (D / jr + 1);
        return {
          q: "Di kedua sisi sebuah jalan lurus sepanjang " + D + " m akan ditanam pohon peneduh dengan jarak antarpohon " + jr + " m, dimulai tepat dari ujung jalan sampai ujung lainnya. Banyak pohon yang diperlukan adalah …",
          opts: U.pilihanAngka(r, bnyk, { salah: [2 * D / jr, D / jr + 1, D / jr, 2 * (D / jr - 1)], bulat: true, min: 1, langkah: 1 }),
          exp: "Pada satu sisi jalan terdapat " + D + " : " + jr + " = " + (D / jr) + " selang, sehingga pohonnya " + (D / jr) + " + 1 = " + (D / jr + 1) + " batang. Untuk dua sisi diperlukan 2 × " + (D / jr + 1) + " = " + bnyk + " batang."
        };
      }
      var s = r.pick([20, 25, 30, 40, 50]), pm = r.int(3, 12), lm = r.int(2, pm), isi = r.pick([4, 5, 6, 8, 10]);
      if ((pm * 100) % s !== 0 || (lm * 100) % s !== 0) return null;
      var ubin = (pm * 100 / s) * (lm * 100 / s), dus = Math.ceil(ubin / isi);
      if (ubin % isi === 0 && r.bool(0.7)) return null;
      return {
        q: "Lantai ruang arsip berukuran " + pm + " m × " + lm + " m akan dipasangi ubin persegi berukuran " + s + " cm × " + s + " cm. Ubin dijual dalam dus berisi " + isi + " buah. Banyak dus ubin yang harus dibeli paling sedikit adalah …",
        opts: U.pilihanAngka(r, dus, { salah: [Math.floor(ubin / isi), dus + 1, ubin, dus - 2], bulat: true, min: 1, langkah: 1 }),
        exp: "Banyak ubin = (" + (pm * 100) + " : " + s + ") × (" + (lm * 100) + " : " + s + ") = " + (pm * 100 / s) + " × " + (lm * 100 / s) + " = " + n(ubin) + " buah. " +
          (ubin % isi ? n(ubin) + " : " + isi + " = " + Math.floor(ubin / isi) + " dus lebih " + (ubin % isi) + " buah, sehingga harus dibeli " + n(dus) + " dus." : n(ubin) + " : " + isi + " = " + n(dus) + " dus.")
      };
    });
  });

  reg("cerita", "cerita-kereta", "Kereta melintas", 1.5, function (r) {
    return ulang(function () {
      var kmj = r.pick([36, 54, 72, 90, 108]), ms = kmj * 5 / 18;
      if (r.bool(0.6)) {
        var L = 10 * r.int(12, 30), t = r.int(15, 60), J = ms * t - L, benda = r.pick(["jembatan", "terowongan"]);
        if (J < 100 || J % 10 !== 0) return null;
        return {
          q: "Sebuah kereta api sepanjang " + L + " m melaju dengan kecepatan tetap " + kmj + " km/jam melewati " + benda + " sepanjang " + n(J) + " m. Waktu sejak lokomotif memasuki " + benda + " sampai gerbong terakhir keluar dari " + benda + " itu adalah … detik.",
          opts: U.pilihanAngka(r, t, { salah: [J / ms, L / ms, (J - L) / ms], bulat: true, min: 1, langkah: r.pick([1, 2, 3]) }),
          exp: "Kecepatan " + kmj + " km/jam = " + ms + " m/detik. Agar seluruh rangkaian keluar, kereta harus menempuh panjang " + benda + " ditambah panjang kereta: " + n(J) + " + " + L + " = " + n(J + L) + " m. Waktu = " + n(J + L) + " : " + ms + " = " + t + " detik."
        };
      }
      var v2 = r.pick([36, 54, 72, 90]), ms2 = v2 * 5 / 18, t2 = r.int(6, 20), jml = (ms + ms2) * t2, L1 = 10 * r.int(10, 25), L2 = jml - L1;
      if (L2 < 80 || L2 % 10 !== 0 || v2 === kmj) return null;
      return {
        q: "Dua kereta api melaju berlawanan arah pada dua rel yang sejajar. Kereta pertama sepanjang " + L1 + " m berkecepatan " + kmj + " km/jam, sedangkan kereta kedua sepanjang " + L2 + " m berkecepatan " + v2 + " km/jam. Waktu sejak kedua lokomotif berpapasan sampai kedua gerbong terakhir saling melewati adalah … detik.",
        opts: U.pilihanAngka(r, t2, { salah: [jml / Math.abs(ms - ms2), L1 / ms, L2 / ms2, jml / ms], bulat: true, min: 1, langkah: 1 }),
        exp: "Kecepatan kedua kereta " + ms + " m/detik dan " + ms2 + " m/detik. Karena berlawanan arah, kecepatan relatifnya " + (ms + ms2) + " m/detik. Jarak yang harus dilewati = " + L1 + " + " + L2 + " = " + jml + " m, sehingga waktunya " + jml + " : " + (ms + ms2) + " = " + t2 + " detik."
      };
    });
  });

  reg("cerita", "cerita-barisan", "Barisan dalam konteks", 2, function (r) {
    var j = r.int(0, 2);
    if (j === 0) {
      var a = r.int(8, 20), d = r.int(2, 5), k = r.int(8, 20), un = a + (k - 1) * d, total = k * (a + un) / 2, tanyaTotal = r.bool(0.6);
      return {
        q: "Kursi di sebuah aula disusun berbaris. Baris pertama berisi " + a + " kursi dan setiap baris berikutnya berisi " + d + " kursi lebih banyak daripada baris di depannya. Jika terdapat " + k + " baris, " + (tanyaTotal ? "banyak kursi seluruhnya adalah …" : "banyak kursi pada baris terakhir adalah …"),
        opts: U.pilihanAngka(r, tanyaTotal ? total : un, { salah: tanyaTotal ? [k * un, k * a, total - un, k * (a + un)] : [a + k * d, un - d, a * k], bulat: true, min: 1, langkah: tanyaTotal ? r.pick([5, 10, d]) : 1 }),
        exp: "Baris terakhir berisi " + a + " + (" + k + " − 1) × " + d + " = " + un + " kursi." + (tanyaTotal ? " Jumlah seluruhnya = " + fr(k, 2) + " × (" + a + " + " + un + ") = " + n(total) + " kursi." : "")
      };
    }
    if (j === 1) {
      var a2 = 50000 * r.int(2, 10), d2 = 10000 * r.int(1, 5), k2 = r.pick([6, 8, 10, 12]), un2 = a2 + (k2 - 1) * d2, tot2 = k2 * (a2 + un2) / 2, nm = r.pick(U.NAMA);
      return {
        q: nm + " menabung " + U.rp(a2) + " pada bulan pertama. Setiap bulan berikutnya ia menabung " + U.rp(d2) + " lebih banyak daripada bulan sebelumnya. Jumlah tabungan " + nm + " setelah " + k2 + " bulan adalah …",
        opts: U.pilihanAngka(r, tot2, { fmt: U.rp, salah: [k2 * a2, k2 * un2, un2, tot2 - un2], bulat: true, min: 1000, langkah: r.pick([50000, 100000]) }),
        exp: "Setoran bulan ke-" + k2 + " = " + U.rp(a2) + " + " + (k2 - 1) + " × " + U.rp(d2) + " = " + U.rp(un2) + ". Jumlah " + k2 + " setoran = " + fr(k2, 2) + " × (" + U.rp(a2) + " + " + U.rp(un2) + ") = " + U.rp(tot2) + "."
      };
    }
    var awal = r.pick([50, 100, 150, 200, 250, 400]), selang = r.pick([15, 20, 30]), kali = r.int(3, 7), hasil = awal * Math.pow(2, kali);
    return {
      q: "Dalam suatu percobaan, banyak bakteri menjadi dua kali lipat setiap " + selang + " menit. Jika pada awal pengamatan terdapat " + awal + " bakteri, banyak bakteri setelah " + durasi(kali * selang / 60) + " adalah …",
      opts: U.pilihanAngka(r, hasil, { salah: [awal * 2 * kali, awal * Math.pow(2, kali - 1), awal * Math.pow(2, kali + 1), awal * kali], bulat: true, min: 1, langkah: awal }),
      exp: U.cap(durasi(kali * selang / 60)) + " = " + kali + " × " + selang + " menit, sehingga terjadi " + kali + " kali pelipatan. Banyak bakteri = " + awal + " × 2<sup>" + kali + "</sup> = " + awal + " × " + Math.pow(2, kali) + " = " + n(hasil) + "."
    };
  });
})(typeof window !== "undefined" ? window : globalThis);
