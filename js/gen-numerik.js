/* SipalingASN — pembuat soal TIU numerik
   Berhitung, deret angka, perbandingan kuantitatif, soal cerita.
   Setiap fungsi menerima RNG ber-seed dan mengembalikan { q, opts:[{t,s}], exp }. */
(function (root) {
  "use strict";
  var CPNS = root.CPNS, U = CPNS.U, F = U.F, n = U.num;

  function reg(topic, key, nama, bobot, make) {
    CPNS.gen.reg({ key: key, sub: "TIU", topic: topic, nama: nama, bobot: bobot, make: make });
  }
  /* ulangi sampai fn menghasilkan soal yang sah */
  function ulang(fn, maks) {
    for (var i = 0; i < (maks || 500); i++) {
      var v = null;
      try { v = fn(i); } catch (e) { v = null; }
      if (v) return v;
    }
    throw new Error("gagal menyusun soal");
  }
  function fr(a, b) { return '<span class="fr"><span>' + a + "</span><span>" + b + "</span></span>"; }
  function tanda(v) { return (v < 0 ? "− " : "+ ") + n(Math.abs(v)); }
  /* bentuk linear: 3x + 5, x − 2, 4y */
  function lin(a, b, v) {
    var s = (a === 1 ? "" : a === -1 ? "−" : n(a)) + v;
    return b === 0 ? s : s + " " + tanda(b);
  }
  function banding(x, y) { return Math.abs(x - y) < 1e-9 ? "=" : x > y ? ">" : "<"; }

  /* ================= BERHITUNG ================= */

  reg("berhitung", "hitung-campuran", "Operasi hitung campuran", 3, function (r) {
    var pola = r.int(0, 3), a, b, c, d, e, teks, ans, salah, exp;
    if (pola === 0) {
      a = r.int(12, 36); b = r.int(3, 9); d = r.int(3, 9); c = d * r.int(6, 18); e = r.int(8, 45);
      ans = a * b + c / d - e;
      teks = a + " × " + b + " + " + c + " : " + d + " − " + e;
      salah = [(a * b + c) / d - e, a * b + c / d + e, a * b + c - e];
      exp = "Perkalian dan pembagian dikerjakan lebih dulu: " + a + " × " + b + " = " + n(a * b) + " dan " + c + " : " + d + " = " + (c / d) + ". Lalu " + n(a * b) + " + " + (c / d) + " − " + e + " = " + n(ans) + ".";
    } else if (pola === 1) {
      a = r.int(15, 60); b = r.int(4, 12); c = r.int(3, 9); e = r.int(2, 8); d = e * r.int(3, 12);
      ans = a + b * c - d / e;
      teks = a + " + " + b + " × " + c + " − " + d + " : " + e;
      salah = [(a + b) * c - d / e, a + b * c + d / e, (a + b * c - d) / e];
      exp = "Perkalian dan pembagian dikerjakan lebih dulu: " + b + " × " + c + " = " + (b * c) + " dan " + d + " : " + e + " = " + (d / e) + ". Lalu " + a + " + " + (b * c) + " − " + (d / e) + " = " + n(ans) + ".";
    } else if (pola === 2) {
      a = r.int(6, 25); b = r.int(6, 25); c = r.int(3, 8); e = r.int(2, 9); d = e * r.int(4, 15);
      ans = (a + b) * c - d / e;
      teks = "(" + a + " + " + b + ") × " + c + " − " + d + " : " + e;
      salah = [a + b * c - d / e, ((a + b) * c - d) / e, (a + b) * c + d / e];
      exp = "Isi kurung lebih dulu: " + a + " + " + b + " = " + (a + b) + ". Kemudian " + (a + b) + " × " + c + " = " + n((a + b) * c) + " dan " + d + " : " + e + " = " + (d / e) + ", sehingga hasilnya " + n((a + b) * c) + " − " + (d / e) + " = " + n(ans) + ".";
    } else {
      a = r.int(6, 15); b = r.int(14, 30); c = r.int(3, b - 5); e = r.int(2, 9); d = e * r.int(4, 15);
      ans = a * (b - c) + d / e;
      teks = a + " × (" + b + " − " + c + ") + " + d + " : " + e;
      salah = [a * b - c + d / e, (a * (b - c) + d) / e, a * (b - c) - d / e];
      exp = "Isi kurung lebih dulu: " + b + " − " + c + " = " + (b - c) + ". Kemudian " + a + " × " + (b - c) + " = " + n(a * (b - c)) + " dan " + d + " : " + e + " = " + (d / e) + ", sehingga hasilnya " + n(ans) + ".";
    }
    return {
      q: "Nilai dari " + teks + " adalah …",
      opts: U.pilihanAngka(r, ans, { salah: salah, bulat: true, langkah: r.pick([1, 2, 5, 10]) }),
      exp: exp
    };
  });

  function pilihanPecahan(r, ans, kandidat) {
    var seen = {}; seen[ans.n + "/" + ans.d] = 1;
    var lows = [], highs = [], va = F.val(ans);
    kandidat.forEach(function (v) {
      if (!v || !(v.n > 0) || !(v.d > 0)) return;
      var k = v.n + "/" + v.d; if (seen[k]) return; seen[k] = 1;
      (F.val(v) < va ? lows : highs).push(v);
    });
    function dekat(a, b) { return Math.abs(F.val(a) - va) - Math.abs(F.val(b) - va); }
    lows.sort(dekat); highs.sort(dekat);
    var p = r.int(0, 4);
    var nl = Math.min(p, lows.length), nh = Math.min(4 - nl, highs.length);
    nl = Math.min(4 - nh, lows.length);
    var pick = lows.slice(0, nl).concat(highs.slice(0, nh));
    if (pick.length < 4) throw new Error("pengecoh pecahan kurang");
    return pick.concat([ans]).sort(function (a, b) { return F.val(a) - F.val(b); })
      .map(function (v) { return { t: F.html(v, true), s: F.eq(v, ans) ? 5 : 0 }; });
  }
  function sekitar(ans, den) {
    var num = Math.round(F.val(ans) * den), out = [];
    for (var k = -5; k <= 5; k++) if (k !== 0) out.push(F(num + k, den));
    return out;
  }

  reg("berhitung", "hitung-pecahan", "Operasi pecahan", 3, function (r) {
    var D = [2, 3, 4, 5, 6, 8, 10, 12];
    return ulang(function () {
      var kali = r.bool(0.4);
      var b = r.pick(D), d = r.pick(D), f = r.pick(D);
      var a = r.int(1, b - 1), c = r.int(1, d - 1), e = r.int(1, f - 1);
      if (U.gcd(a, b) !== 1 || U.gcd(c, d) !== 1 || U.gcd(e, f) !== 1) return null;
      var A = F(a, b), B = F(c, d), C = F(e, f), ans, teks, exp, kand, L;
      if (!kali) {
        if (b === d || d === f) return null;
        ans = F.sub(F.add(A, B), C);
        if (ans.n <= 0) return null;
        L = U.lcm(U.lcm(b, d), f);
        teks = F.html(A) + " + " + F.html(B) + " − " + F.html(C);
        kand = sekitar(ans, L);
        exp = "Samakan penyebut menjadi " + L + ": " + fr(a * L / b, L) + " + " + fr(c * L / d, L) + " − " + fr(e * L / f, L) + " = " + fr(a * L / b + c * L / d - e * L / f, L) +
          (ans.d !== L ? " = " + F.html(ans, true) : "") + ".";
      } else {
        ans = F.div(F.mul(A, B), C);
        teks = F.html(A) + " × " + F.html(B) + " : " + F.html(C);
        kand = [F.mul(F.mul(A, B), C), F.div(A, F.mul(B, C))]
          .concat(sekitar(ans, ans.d === 1 ? 2 : ans.d)).concat(sekitar(ans, ans.d * 2));
        exp = "Membagi dengan pecahan sama dengan mengalikan dengan kebalikannya: " + F.html(A) + " × " + F.html(B) + " × " + fr(f, e) + " = " + fr(a * c * f, b * d * e) +
          " = " + F.html(ans, true) + ".";
      }
      if (ans.d > 60) return null;
      return { q: "Hasil dari " + teks + " adalah …", opts: pilihanPecahan(r, ans, kand), exp: exp };
    });
  });

  reg("berhitung", "hitung-persen", "Persen", 2.5, function (r) {
    var setengah = { "12.5": "1/8", "37.5": "3/8", "62.5": "5/8", "87.5": "7/8", "2.5": "1/40", "7.5": "3/40" };
    var bulat = [15, 35, 45, 55, 65, 85, 24, 36, 48, 16];
    function suku() {
      var p, N;
      if (r.bool(0.5)) { p = Number(r.pick(Object.keys(setengah))); N = 80 * r.int(1, 12); }
      else { p = r.pick(bulat); N = (p % 5 === 0 ? 20 : 25) * r.int(2, 30); }
      return { p: p, N: N, v: Math.round(p * N) / 100 };
    }
    function ket(s) {
      var k = setengah[String(s.p)];
      return n(s.p) + "% × " + n(s.N) + (k ? " = " + k + " × " + n(s.N) : "") + " = " + n(s.v);
    }
    var bentuk = r.int(0, 2), s1 = suku(), s2 = suku(), ans, q, exp, salah;
    if (bentuk === 0) {
      ans = s1.v; q = n(s1.p) + "% dari " + n(s1.N) + " adalah …";
      exp = ket(s1) + "."; salah = [s1.v * 10, s1.v / 10, s1.N - s1.v];
    } else if (bentuk === 1) {
      ans = s1.v + s2.v; q = "Nilai dari " + n(s1.p) + "% × " + n(s1.N) + " + " + n(s2.p) + "% × " + n(s2.N) + " adalah …";
      exp = ket(s1) + " dan " + ket(s2) + ". Jumlahnya " + n(ans) + "."; salah = [Math.abs(s1.v - s2.v), s1.v + s2.v * 10];
    } else {
      ans = s1.N; q = n(s1.v) + " adalah " + n(s1.p) + "% dari …";
      exp = "Bilangan yang dicari = " + n(s1.v) + " : " + n(s1.p) + "% = " + n(s1.v) + " × 100 : " + n(s1.p) + " = " + n(ans) + ".";
      salah = [s1.v * s1.p, s1.N / 2, s1.N * 2];
    }
    return { q: q, opts: U.pilihanAngka(r, ans, { salah: salah, bulat: true, min: 1, langkah: bentuk === 2 ? r.pick([10, 20, 40]) : r.pick([1, 2, 5]) }), exp: exp };
  });

  reg("berhitung", "hitung-desimal", "Desimal", 2, function (r) {
    var X = r.pick([25, 50, 75, 125, 150, 250]), k = r.int(3, 20);
    var P = X * 4 * k / 10, Z = 5 * r.int(3, 99), plus = r.bool(0.5);
    if (Z >= P) plus = true;
    var ans = plus ? P + Z : P - Z;
    function d(h) { return n(h / 100); }
    return {
      q: "Hasil dari " + d(X) + " × " + d(40 * k) + (plus ? " + " : " − ") + d(Z) + " adalah …",
      opts: U.pilihanAngka(r, ans, { fmt: d, min: 5, langkah: r.pick([5, 10, 25]), salah: [plus ? P - Z : P + Z, P * 10 + (plus ? Z : -Z), P / 10 + (plus ? Z : -Z)] }),
      exp: d(X) + " × " + d(40 * k) + " = " + d(P) + ". Kemudian " + d(P) + (plus ? " + " : " − ") + d(Z) + " = " + d(ans) + "."
    };
  });

  reg("berhitung", "hitung-kuadrat", "Selisih kuadrat", 1.5, function (r) {
    var s = r.pick([40, 50, 60, 80, 100, 120, 150, 200]), d = r.pick([2, 4, 6, 8, 10, 12, 14]);
    var a = (s + d) / 2, b = (s - d) / 2, ans = s * d;
    return {
      q: "Nilai dari " + a + "<sup>2</sup> − " + b + "<sup>2</sup> adalah …",
      opts: U.pilihanAngka(r, ans, {
        salah: [d * d, s * d / 2, s * (d - 2), (s - 10) * d, s * (d - 1), s * d - d * d,
          s * d * 2, s * (d + 2), (s + 10) * d, s * (d + 1), s * d + d * d],
        bulat: true, min: 1, langkah: r.pick([10, 20, d])
      }),
      exp: "Gunakan a² − b² = (a + b)(a − b): (" + a + " + " + b + ")(" + a + " − " + b + ") = " + s + " × " + d + " = " + n(ans) + "."
    };
  });

  reg("berhitung", "hitung-akar", "Akar dan kuadrat", 1.5, function (r) {
    var pola = r.int(0, 2), a = r.int(11, 25), b = r.int(2, 9), c = r.int(3, 12), d = r.int(11, 30), teks, ans, exp;
    if (pola === 0) {
      teks = "√" + n(a * a) + " × √" + (b * b) + " − √" + n(d * d); ans = a * b - d;
      exp = "√" + n(a * a) + " = " + a + ", √" + (b * b) + " = " + b + ", dan √" + n(d * d) + " = " + d + ". Jadi " + a + " × " + b + " − " + d + " = " + n(ans) + ".";
    } else if (pola === 1) {
      var tr = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), m = r.int(1, 4);
      teks = "√(" + tr[0] * m + "<sup>2</sup> + " + tr[1] * m + "<sup>2</sup>)"; ans = tr[2] * m;
      exp = (tr[0] * m) + "² + " + (tr[1] * m) + "² = " + n(tr[0] * tr[0] * m * m) + " + " + n(tr[1] * tr[1] * m * m) + " = " + n(ans * ans) + ", dan √" + n(ans * ans) + " = " + ans + ".";
    } else {
      teks = a + "<sup>2</sup> − √" + n(d * d) + " + " + c + "<sup>2</sup>"; ans = a * a - d + c * c;
      exp = a + "² = " + (a * a) + ", √" + n(d * d) + " = " + d + ", dan " + c + "² = " + (c * c) + ". Jadi " + (a * a) + " − " + d + " + " + (c * c) + " = " + n(ans) + ".";
    }
    return { q: "Nilai dari " + teks + " adalah …", opts: U.pilihanAngka(r, ans, { bulat: true, langkah: r.pick([1, 2, 3]) }), exp: exp };
  });

  reg("berhitung", "hitung-persamaan", "Persamaan linear", 2, function (r) {
    var x = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]);
    var a = r.int(3, 9), c = r.int(1, a - 1), b = r.int(-20, 20);
    var d = (a - c) * x + b, p = r.int(2, 6), q = r.pick([-12, -9, -7, -5, -3, 3, 4, 5, 7, 8, 11]);
    var ans = p * x + q;
    return {
      q: "Jika " + lin(a, b, "x") + " = " + lin(c, d, "x") + ", nilai " + lin(p, q, "x") + " adalah …",
      opts: U.pilihanAngka(r, ans, { salah: [x, p * x - q, -p * x + q, p * (x + 1) + q], bulat: true, langkah: r.pick([1, 2, p]) }),
      exp: "Kumpulkan suku sejenis: " + (a - c === 1 ? "x = " + n(x) : n(a - c) + "x = " + n(d - b) + ", sehingga x = " + n(x)) + ". Maka " + lin(p, q, "x") + " = " + p + " × " + (x < 0 ? "(" + n(x) + ")" : n(x)) + " " + tanda(q) + " = " + n(ans) + "."
    };
  });

  reg("berhitung", "hitung-pangkat", "Bilangan berpangkat", 1.5, function (r) {
    var g = r.pick([2, 3, 5]), maxE = g === 2 ? 7 : g === 3 ? 5 : 4;
    var e = r.int(2, maxE), c = r.int(2, 6), a = r.int(1, e + c - 1), b = e + c - a, ans = Math.pow(g, e);
    function pw(x) { return g + "<sup>" + x + "</sup>"; }
    return {
      q: "Nilai dari " + pw(a) + " × " + pw(b) + " : " + pw(c) + " adalah …",
      opts: U.pilihanAngka(r, ans, {
        salah: [Math.pow(g, e - 1), Math.pow(g, e - 2), g * e, ans - g, Math.pow(g - 1, e), ans / g + g,
          Math.pow(g, e + 1), Math.pow(g, e + 2), ans + g, ans + g * g, Math.pow(g + 1, e), ans * g - g],
        bulat: true, min: 1, langkah: g
      }),
      exp: "Pada perkalian pangkat dijumlahkan dan pada pembagian pangkat dikurangkan: " + g + "<sup>" + a + " + " + b + " − " + c + "</sup> = " + pw(e) + " = " + n(ans) + "."
    };
  });

  /* ================= DERET ================= */

  reg("deret", "deret-angka", "Deret angka (10 pola)", 6, function (r) {
    return ulang(function () {
      var jenis = r.weighted([
        { k: "aritmetika", bobot: 1 }, { k: "bertingkat", bobot: 2.5 }, { k: "geometri", bobot: 1.5 },
        { k: "selang", bobot: 2.5 }, { k: "gantian", bobot: 2 }, { k: "fibonacci", bobot: 1.5 },
        { k: "kuadrat", bobot: 1.5 }, { k: "bedakali", bobot: 1.5 }, { k: "tiga", bobot: 1.5 }, { k: "naikturun", bobot: 1.5 }
      ]).k;
      var t = [], i, next, exp, salah = [], opts = null, a, d, q, m, k, last;

      if (jenis === "aritmetika") {
        d = r.pick([-9, -8, -7, -6, -4, -3, 3, 4, 6, 7, 8, 9, 11, 12, 13]);
        a = d < 0 ? r.int(60, 120) : r.int(3, 60);
        for (i = 0; i < 5; i++) t.push(a + i * d);
        next = a + 5 * d; salah = [next + 1, next - 1, next + d, next + 2, next - 2];
        exp = "Setiap suku " + (d > 0 ? "bertambah " : "berkurang ") + Math.abs(d) + ", sehingga suku berikutnya " + n(t[4]) + " " + tanda(d) + " = " + n(next) + ".";
      } else if (jenis === "bertingkat") {
        var d0 = r.int(1, 6), dd = r.int(1, 5), turun = r.bool(0.3), ds = [];
        t.push(turun ? r.int(120, 180) : r.int(1, 20));
        for (i = 0; i < 5; i++) { ds.push(d0 + i * dd); t.push(t[i] + (turun ? -1 : 1) * (d0 + i * dd)); }
        var nd = d0 + 5 * dd; next = t[5] + (turun ? -nd : nd);
        salah = [t[5] + (turun ? -1 : 1) * ds[4], next + 1, next - 1, next + dd, next - dd];
        exp = "Selisih antarsuku berturut-turut " + ds.join(", ") + " (bertambah " + dd + "). Selisih berikutnya " + nd + ", sehingga suku berikutnya " + n(t[5]) + (turun ? " − " : " + ") + nd + " = " + n(next) + ".";
      } else if (jenis === "geometri") {
        if (r.bool(0.6)) {
          a = r.int(1, 6); q = r.pick([2, 3]); m = q === 2 ? 6 : 5;
          for (i = 0; i < m; i++) t.push(a * Math.pow(q, i));
          next = a * Math.pow(q, m); last = t[m - 1];
          salah = [last + (last - t[m - 2]), next + a, next - a, next + q, last * (q + 1)];
          exp = "Setiap suku dikalikan " + q + ", sehingga suku berikutnya " + n(last) + " × " + q + " = " + n(next) + ".";
        } else {
          a = r.int(1, 9) * 64;
          for (i = 0; i < 5; i++) t.push(a / Math.pow(2, i));
          next = a / 32; last = t[4];
          salah = [last - (t[3] - last), next + 2, next - 1, next + 4, next * 4];
          exp = "Setiap suku dibagi 2, sehingga suku berikutnya " + n(last) + " : 2 = " + n(next) + ".";
        }
      } else if (jenis === "selang") {
        var a1 = r.int(2, 30), d1 = r.pick([2, 3, 4, 5, 6, 7]), a2 = r.int(30, 80), d2 = r.pick([-6, -5, -4, -3, -2, 2, 3, 5, 8]);
        if (d1 === d2) return null;
        for (i = 0; i < 4; i++) { t.push(a1 + i * d1); t.push(a2 + i * d2); }
        var n1 = a1 + 4 * d1, n2 = a2 + 4 * d2;
        if (n2 <= 0 || n1 === n2) return null;
        var ps = function (x, y) { return n(x) + " dan " + n(y); };
        opts = U.pilihan(r, ps(n1, n2), [ps(n1 + 1, n2), ps(n2, n1), ps(n1, n2 - d2 + d1), ps(n1 + d1, n2 + d2), ps(n1 - 1, n2 - 1), ps(a1 + 3 * d1 + d2, a2 + 3 * d2 + d1), ps(n1, n2 + 1)]);
        exp = "Deret terdiri atas dua larik berselang. Suku ganjil: " + [0, 1, 2, 3].map(function (j) { return a1 + j * d1; }).join(", ") + " (" + tanda(d1).replace(" ", "") + "). Suku genap: " + [0, 1, 2, 3].map(function (j) { return a2 + j * d2; }).join(", ") + " (" + tanda(d2).replace(" ", "") + "). Dua suku berikutnya " + n(n1) + " dan " + n(n2) + ".";
        return { q: soalDeret(t, "Dua bilangan yang tepat untuk melanjutkan deret tersebut adalah …"), opts: opts, exp: exp };
      } else if (jenis === "gantian") {
        var s = r.int(1, 6); m = r.pick([2, 3]); k = r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
        var kaliDulu = r.bool();
        t.push(s);
        for (i = 0; i < 6; i++) t.push(((i % 2 === 0) === kaliDulu) ? t[i] * m : t[i] + k);
        last = t[6];
        var opKali = ((6 % 2 === 0) === kaliDulu);
        next = opKali ? last * m : last + k;
        if (t.some(function (v) { return v <= 0 || v > 4000; }) || next <= 0) return null;
        if (new Set(t).size !== t.length) return null;
        salah = [opKali ? last + k : last * m, next + 1, next - 1, next + m, next - m, next + k];
        var pola = kaliDulu ? "×" + m + ", " + tanda(k).replace(" ", "") : tanda(k).replace(" ", "") + ", ×" + m;
        exp = "Pola berselang-seling: " + pola + ", lalu berulang. Operasi berikutnya " + (opKali ? "×" + m : tanda(k).replace(" ", "")) + ", sehingga suku berikutnya " + n(next) + ".";
      } else if (jenis === "fibonacci") {
        a = r.int(1, 9); var b = r.int(1, 12);
        if (a === b) return null;
        t = [a, b]; for (i = 2; i < 7; i++) t.push(t[i - 1] + t[i - 2]);
        next = t[5] + t[6];
        salah = [t[6] + (t[6] - t[5]), next + 1, next - 1, next + a, 2 * t[6], next - b];
        exp = "Setiap suku adalah jumlah dua suku sebelumnya: " + n(t[5]) + " + " + n(t[6]) + " = " + n(next) + ".";
      } else if (jenis === "kuadrat") {
        var c = r.int(-3, 6);
        if (r.bool(0.7)) {
          var s0 = r.int(1, 9);
          for (i = 0; i < 5; i++) t.push((s0 + i) * (s0 + i) + c);
          next = (s0 + 5) * (s0 + 5) + c;
          exp = "Suku-sukunya adalah bilangan kuadrat berurutan (" + s0 + "², " + (s0 + 1) + "², " + (s0 + 2) + "², …)" + (c ? " yang masing-masing " + (c > 0 ? "ditambah " : "dikurangi ") + Math.abs(c) : "") + ". Suku berikutnya " + (s0 + 5) + "²" + (c ? " " + tanda(c) : "") + " = " + n(next) + ".";
        } else {
          for (i = 1; i <= 5; i++) t.push(i * i * i + c);
          next = 216 + c;
          exp = "Suku-sukunya adalah bilangan pangkat tiga berurutan (1³, 2³, 3³, …)" + (c ? " yang masing-masing " + (c > 0 ? "ditambah " : "dikurangi ") + Math.abs(c) : "") + ". Suku berikutnya 6³" + (c ? " " + tanda(c) : "") + " = " + n(next) + ".";
        }
        last = t[4];
        salah = [last + (last - t[3]), next + 1, next - 1, next + 2, next - 2, last + (last - t[3]) + 1];
      } else if (jenis === "bedakali") {
        a = r.int(1, 20); var e0 = r.int(1, 4); q = r.pick([2, 3]); m = q === 2 ? 6 : 5; var bd = [];
        t.push(a);
        for (i = 0; i < m - 1; i++) { bd.push(e0 * Math.pow(q, i)); t.push(t[i] + e0 * Math.pow(q, i)); }
        var nb = e0 * Math.pow(q, m - 1); last = t[m - 1]; next = last + nb;
        salah = [last + bd[bd.length - 1], next + 1, next - 1, next + e0, last * q, next - q];
        exp = "Selisih antarsuku " + bd.join(", ") + " (setiap kali dikalikan " + q + "). Selisih berikutnya " + nb + ", sehingga suku berikutnya " + n(last) + " + " + nb + " = " + n(next) + ".";
      } else if (jenis === "tiga") {
        var D3 = r.sample([-5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9], 3), A3 = [r.int(5, 30), r.int(20, 60), r.int(40, 90)];
        A3 = r.shuffle(A3);
        for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) t.push(A3[k] + i * D3[k]);
        next = A3[0] + 3 * D3[0];
        if (t.some(function (v) { return v <= 0; }) || next <= 0) return null;
        salah = [A3[1] + 3 * D3[1], A3[2] + 3 * D3[2], next + 1, next - 1, t[8] + D3[0], next + D3[0]];
        exp = "Deret terdiri atas tiga larik yang berselang (lihat setiap tiga suku). Larik pertama: " + [0, 1, 2].map(function (j) { return A3[0] + j * D3[0]; }).join(", ") + " (" + tanda(D3[0]).replace(" ", "") + "), sehingga suku berikutnya " + n(next) + ".";
      } else {
        var up = r.int(5, 15), dn = r.int(1, up - 1), naik = r.bool(0.65), st = naik ? r.int(5, 40) : r.int(70, 120);
        var pa = naik ? up : -up, pb = naik ? -dn : dn;
        t.push(st);
        for (i = 0; i < 6; i++) t.push(t[i] + (i % 2 === 0 ? pa : pb));
        last = t[6]; next = last + pa;
        if (t.some(function (v) { return v <= 0; }) || next <= 0) return null;
        salah = [last + pb, next + 1, next - 1, last + pa + pb, next + 2];
        exp = "Pola berulang: " + tanda(pa).replace(" ", "") + ", " + tanda(pb).replace(" ", "") + ". Setelah " + n(last) + " giliran " + tanda(pa).replace(" ", "") + ", sehingga suku berikutnya " + n(next) + ".";
      }
      return {
        q: soalDeret(t, "Bilangan yang tepat untuk melanjutkan deret tersebut adalah …"),
        opts: U.pilihanAngka(r, next, { salah: salah, bulat: true, langkah: 1 }),
        exp: exp
      };
    });
  });

  function soalDeret(t, tanya) {
    return 'Perhatikan deret berikut.<div class="deret">' + t.map(function (v) { return typeof v === "number" ? n(v) : v; }).join(", ") + ", …</div>" + tanya;
  }

  reg("deret", "deret-huruf", "Deret huruf", 1.2, function (r) {
    return ulang(function () {
      var jenis = r.int(0, 2), pos = [], i, next, exp, a, d;
      function L(p) { return U.HURUF.charAt(p - 1); }
      if (jenis === 0) {
        a = r.int(1, 8); d = r.int(2, 4);
        for (i = 0; i < 5; i++) pos.push(a + i * d);
        next = a + 5 * d; exp = "Setiap huruf maju " + d + " langkah dalam abjad, sehingga huruf setelah " + L(pos[4]) + " adalah " + L(next) + ".";
      } else if (jenis === 1) {
        a = r.int(1, 5); d = r.int(1, 2); pos = [a];
        for (i = 0; i < 5; i++) pos.push(pos[i] + d + i);
        next = pos.pop();
        if (next > 26) return null;
        exp = "Loncatan huruf bertambah satu setiap langkah (+" + d + ", +" + (d + 1) + ", +" + (d + 2) + ", …). Loncatan berikutnya +" + (d + 4) + ", sehingga hurufnya " + L(next) + ".";
      } else {
        a = r.int(1, 6); var b = r.int(20, 26), d1 = r.int(1, 3), d2 = r.int(1, 3);
        for (i = 0; i < 3; i++) { pos.push(a + i * d1); pos.push(b - i * d2); }
        next = a + 3 * d1;
        exp = "Ada dua larik berselang: larik pertama maju " + d1 + " huruf (" + [0, 1, 2].map(function (j) { return L(a + j * d1); }).join(", ") + "), larik kedua mundur " + d2 + " huruf. Giliran larik pertama, sehingga hurufnya " + L(next) + ".";
      }
      if (next > 26 || next < 1) return null;
      /* pengecoh: huruf di sekitar jawaban; banyaknya huruf sebelum jawaban dibuat merata agar posisi jawaban tidak tertebak */
      var p = r.int(0, 4), lo = [], hi = [];
      r.shuffle([1, 2, 3, 4, 5]).forEach(function (k) { if (next - k >= 1) lo.push(next - k); });
      r.shuffle([1, 2, 3, 4, 5]).forEach(function (k) { if (next + k <= 26) hi.push(next + k); });
      var pakai = lo.slice(0, p).concat(hi.slice(0, 4 - p));
      lo.slice(p).concat(hi.slice(4 - p)).forEach(function (v) { if (pakai.length < 4) pakai.push(v); });
      if (pakai.length < 4) return null;
      var opts = [{ t: L(next), s: 5 }].concat(pakai.map(function (v) { return { t: L(v), s: 0 }; }))
        .sort(function (x, y) { return x.t < y.t ? -1 : 1; });
      return { q: soalDeret(pos.map(L), "Huruf yang tepat untuk melanjutkan deret tersebut adalah …"), opts: opts, exp: exp };
    });
  });

  /* ================= PERBANDINGAN KUANTITATIF ================= */

  var PK_D = [
    ["x = 2y", function (x, y) { return Math.abs(x - 2 * y) < 1e-9; }],
    ["2x = y", function (x, y) { return Math.abs(2 * x - y) < 1e-9; }],
    ["x + y = 0", function (x, y) { return Math.abs(x + y) < 1e-9; }],
    ["x = y + 1", function (x, y) { return Math.abs(x - y - 1) < 1e-9; }],
    ["x + 1 = y", function (x, y) { return Math.abs(x + 1 - y) < 1e-9; }]
  ];
  var PK_SIMPUL = { ">": "Jadi, x &gt; y.", "<": "Jadi, x &lt; y.", "=": "Jadi, x = y.", "?": "Jadi, hubungan x dan y tidak dapat ditentukan." };

  function pk(key, nama, bobot, fn) {
    reg("pk", key, nama, bobot, function (r) {
      return ulang(function () {
        var o = fn(r);
        if (!o) return null;
        var teksD = o.d;
        if (!teksD) {
          var c = r.shuffle(PK_D).filter(function (c) { return o.kasus.every(function (k) { return !c[1](k[0], k[1]); }); })[0];
          if (!c) return null;
          teksD = c[0];
        }
        return {
          q: o.info + "<br>Hubungan yang benar antara x dan y adalah …",
          opts: [
            { t: "x &gt; y", s: o.rel === ">" ? 5 : 0 }, { t: "x &lt; y", s: o.rel === "<" ? 5 : 0 },
            { t: "x = y", s: o.rel === "=" ? 5 : 0 }, { t: teksD, s: 0 },
            { t: "Hubungan x dan y tidak dapat ditentukan", s: o.rel === "?" ? 5 : 0 }
          ],
          exp: o.exp + " " + PK_SIMPUL[o.rel]
        };
      });
    });
  }

  pk("pk-persen", "Membandingkan persen", 2, function (r) {
    var P = [10, 20, 25, 30, 40, 50, 60, 75, 80];
    var p = r.pick(P), A = 20 * r.int(2, 20), x = p * A / 100;
    var q = r.pick(P.filter(function (v) { return v !== p; })), B;
    if (r.bool(0.4) && (100 * x) % q === 0) B = 100 * x / q; else B = 20 * r.int(2, 20);
    if (B === A || B > 900 || B < 20) return null;
    var y = q * B / 100;
    return {
      info: "Diketahui x = " + p + "% dari " + n(A) + " dan y = " + q + "% dari " + n(B) + ".",
      rel: banding(x, y), kasus: [[x, y]],
      exp: "x = " + p + "% × " + n(A) + " = " + n(x) + " dan y = " + q + "% × " + n(B) + " = " + n(y) + "."
    };
  });

  pk("pk-pecahan", "Membandingkan pecahan", 2, function (r) {
    if (r.bool(0.5)) {
      var b = r.int(3, 12), d = r.int(3, 12), a = r.int(1, b - 1), c = r.int(1, d - 1);
      if (b === d || U.gcd(a, b) !== 1 || U.gcd(c, d) !== 1 || Math.abs(a / b - c / d) > 0.15) return null;
      var kiri = a * d, kanan = c * b;
      return {
        info: "Diketahui x = " + fr(a, b) + " dan y = " + fr(c, d) + ".",
        rel: banding(kiri, kanan), kasus: [[a / b, c / d]],
        exp: "Kalikan silang: " + a + " × " + d + " = " + kiri + " dan " + c + " × " + b + " = " + kanan + ". Karena " + kiri + (kiri > kanan ? " &gt; " : " &lt; ") + kanan + ", nilai x " + (kiri > kanan ? "lebih besar" : "lebih kecil") + " daripada y."
      };
    }
    var T = [[1, 4, 25], [3, 4, 75], [1, 8, 12.5], [3, 8, 37.5], [5, 8, 62.5], [7, 8, 87.5], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 20, 45], [3, 25, 12], [7, 25, 28]];
    var e = r.pick(T), sama = r.bool(0.45);
    var pr = sama ? e[2] : e[2] + r.pick([-5, -2.5, 2.5, 5]);
    var xv = e[2] / 100, yv = pr / 100, desimal = r.bool();
    return {
      info: "Diketahui x = " + fr(e[0], e[1]) + " dan y = " + (desimal ? n(pr / 100) : n(pr) + "%") + ".",
      rel: banding(xv, yv), kasus: [[xv, yv]],
      exp: "x = " + fr(e[0], e[1]) + " = " + n(e[2]) + "% = " + n(e[2] / 100) + ", sedangkan y = " + (desimal ? n(pr / 100) + " = " + n(pr) + "%" : n(pr) + "% = " + n(pr / 100)) + "."
    };
  });

  pk("pk-linear", "Dua persamaan linear", 2, function (r) {
    var x0 = r.int(-8, 12), y0 = r.bool(0.3) ? x0 : x0 + r.pick([-3, -2, -1, 1, 2, 3]);
    var a = r.int(2, 7), b = r.int(-15, 15), d = r.int(2, 7), e = r.int(-15, 15);
    if (b === 0 || e === 0) return null;
    return {
      info: "Diketahui " + lin(a, b, "x") + " = " + n(a * x0 + b) + " dan " + lin(d, e, "y") + " = " + n(d * y0 + e) + ".",
      rel: banding(x0, y0), kasus: [[x0, y0]],
      exp: "Dari persamaan pertama: " + a + "x = " + n(a * x0) + ", sehingga x = " + n(x0) + ". Dari persamaan kedua: " + d + "y = " + n(d * y0) + ", sehingga y = " + n(y0) + "."
    };
  });

  pk("pk-kuadrat", "Akar persamaan kuadrat", 2.5, function (r) {
    var s = r.int(3, 12), v, rel;
    if (r.bool(0.36)) { v = r.int(-s, s); rel = "?"; }
    else if (r.bool()) { v = s + r.int(1, 5); rel = "<"; }
    else { v = -s - r.int(1, 5); rel = ">"; }
    var b1 = banding(s, v), b2 = banding(-s, v);
    function h(c) { return c === ">" ? "x &gt; y" : c === "<" ? "x &lt; y" : "x = y"; }
    return {
      info: "Diketahui " + (r.bool() ? "x<sup>2</sup> = " + (s * s) : "x<sup>2</sup> − " + (s * s) + " = 0") + " dan y = " + n(v) + ".",
      rel: rel, kasus: [[s, v], [-s, v]],
      exp: "x² = " + (s * s) + " berarti x = " + s + " atau x = " + n(-s) + ". " +
        (rel === "?" ? "Untuk x = " + s + " diperoleh " + h(b1) + ", sedangkan untuk x = " + n(-s) + " diperoleh " + h(b2) + "."
          : "Kedua nilai x itu " + (rel === "<" ? "lebih kecil" : "lebih besar") + " daripada y = " + n(v) + ".")
    };
  });

  pk("pk-interval", "Rentang nilai", 2, function (r) {
    var a = r.int(1, 8), b = a + r.int(2, 6), c, d, rel, mode = r.int(0, 2);
    if (mode === 0) { c = b + r.int(0, 3); d = c + r.int(2, 6); rel = "<"; }
    else if (mode === 1) { c = b + r.int(0, 3); d = c + r.int(2, 6); rel = ">"; }
    else {
      c = a + r.int(-2, b - a - 1); if (c < 1) return null;
      d = c + r.int(2, 6);
      if (Math.max(a, c) >= Math.min(b, d)) return null;
      rel = "?";
    }
    var X = [a, b], Y = [c, d];
    if (mode === 1) { X = [c, d]; Y = [a, b]; }
    return {
      info: "Diketahui x dan y bilangan real dengan " + X[0] + " &lt; x &lt; " + X[1] + " dan " + Y[0] + " &lt; y &lt; " + Y[1] + ".",
      rel: rel, d: "x + y = 0",
      exp: rel === "?"
        ? "Kedua rentang saling tumpang-tindih di antara " + Math.max(a, c) + " dan " + Math.min(b, d) + ", sehingga x bisa lebih besar maupun lebih kecil daripada y."
        : rel === "<" ? "Nilai x selalu kurang dari " + X[1] + ", sedangkan y selalu lebih dari " + Y[0] + ". Karena " + X[1] + " ≤ " + Y[0] + ", x pasti lebih kecil."
          : "Nilai x selalu lebih dari " + X[0] + ", sedangkan y selalu kurang dari " + Y[1] + ". Karena " + Y[1] + " ≤ " + X[0] + ", x pasti lebih besar."
    };
  });

  pk("pk-pangkat", "Pangkat dan akar", 1.5, function (r) {
    var T = [["2<sup>10</sup>", 1024, "10<sup>3</sup>", 1000], ["2<sup>6</sup>", 64, "4<sup>3</sup>", 64], ["3<sup>4</sup>", 81, "9<sup>2</sup>", 81],
      ["5<sup>3</sup>", 125, "3<sup>5</sup>", 243], ["2<sup>5</sup>", 32, "5<sup>2</sup>", 25], ["2<sup>4</sup>", 16, "4<sup>2</sup>", 16],
      ["7<sup>2</sup>", 49, "2<sup>6</sup>", 64], ["3<sup>3</sup>", 27, "5<sup>2</sup>", 25], ["6<sup>2</sup>", 36, "2<sup>5</sup>", 32],
      ["8<sup>2</sup>", 64, "4<sup>3</sup>", 64], ["2<sup>8</sup>", 256, "4<sup>4</sup>", 256], ["3<sup>5</sup>", 243, "2<sup>8</sup>", 256],
      ["10<sup>2</sup>", 100, "2<sup>7</sup>", 128], ["9<sup>3</sup>", 729, "3<sup>6</sup>", 729], ["4<sup>5</sup>", 1024, "2<sup>9</sup>", 512],
      ["√169", 13, "2<sup>4</sup> − 3", 13], ["√225", 15, "4<sup>2</sup>", 16], ["√196 + √25", 19, "√400", 20], ["√144 × √4", 24, "5<sup>2</sup>", 25],
      ["11<sup>2</sup>", 121, "5<sup>3</sup>", 125], ["6<sup>3</sup>", 216, "15<sup>2</sup>", 225], ["√324", 18, "2 × 3<sup>2</sup>", 18]];
    var e = r.pick(T);
    if (r.bool()) e = [e[2], e[3], e[0], e[1]];
    return {
      info: "Diketahui x = " + e[0] + " dan y = " + e[2] + ".",
      rel: banding(e[1], e[3]), kasus: [[e[1], e[3]]],
      exp: "x = " + e[0] + " = " + n(e[1]) + " dan y = " + e[2] + " = " + n(e[3]) + "."
    };
  });

  pk("pk-statistik", "Rata-rata dan median", 1.5, function (r) {
    var data = [], i;
    for (i = 0; i < 4; i++) data.push(r.int(4, 30));
    var sum = data.reduce(function (p, c) { return p + c; }, 0), last = r.int(4, 30);
    while ((sum + last) % 5 !== 0) last++;
    data.push(last);
    var urut = data.slice().sort(function (p, c) { return p - c; });
    var mean = (sum + last) / 5, med = urut[2];
    return {
      info: "Diketahui data: " + r.shuffle(data).join(", ") + ". Nilai x adalah rata-rata data tersebut dan y adalah mediannya.",
      rel: banding(mean, med), kasus: [[mean, med]],
      exp: "Jumlah data " + (sum + last) + ", sehingga rata-rata x = " + (sum + last) + " : 5 = " + mean + ". Data terurut: " + urut.join(", ") + ", sehingga median y = " + med + "."
    };
  });

  pk("pk-geometri", "Luas bangun datar", 1.5, function (r) {
    var SAMA = { 6: [[9, 4], [12, 3]], 8: [[16, 4]], 10: [[20, 5], [25, 4]], 12: [[16, 9], [18, 8], [24, 6]], 14: [[28, 7]], 15: [[25, 9]], 16: [[32, 8]], 18: [[27, 12]], 20: [[25, 16], [40, 10]] };
    var s = Number(r.pick(Object.keys(SAMA))), pl;
    if (r.bool(0.35)) pl = r.pick(SAMA[s]);
    else { var l = r.int(3, s - 1), p = Math.round(s * s / l) + r.pick([-2, -1, 1, 2]); pl = [p, l]; if (p <= l) return null; }
    var x = s * s, y = pl[0] * pl[1];
    return {
      info: "Nilai x adalah luas persegi yang kelilingnya " + (4 * s) + " cm, sedangkan y adalah luas persegi panjang berukuran " + pl[0] + " cm × " + pl[1] + " cm (keduanya dalam cm²).",
      rel: banding(x, y), kasus: [[x, y]],
      exp: "Sisi persegi = " + (4 * s) + " : 4 = " + s + " cm, sehingga x = " + s + "² = " + x + ". Luas persegi panjang y = " + pl[0] + " × " + pl[1] + " = " + y + "."
    };
  });

  pk("pk-diskon", "Harga setelah diskon", 1.5, function (r) {
    var DS = [10, 15, 20, 25, 30, 40, 50];
    var H1 = 20000 * r.int(3, 25), d1 = r.pick(DS), x = H1 * (100 - d1) / 100;
    var d2 = r.pick(DS.filter(function (v) { return v !== d1; })), H2;
    if (r.bool(0.35) && (100 * x) % (100 - d2) === 0 && (100 * x / (100 - d2)) % 1000 === 0) H2 = 100 * x / (100 - d2);
    else H2 = 20000 * r.int(3, 25);
    if (H2 === H1) return null;
    var y = H2 * (100 - d2) / 100;
    if (Math.abs(x - y) > 0.3 * x) return null;
    return {
      info: "Nilai x adalah harga yang dibayar untuk barang seharga " + U.rp(H1) + " dengan diskon " + d1 + "%, sedangkan y adalah harga yang dibayar untuk barang seharga " + U.rp(H2) + " dengan diskon " + d2 + "%.",
      rel: banding(x, y), kasus: [[x, y]],
      exp: "x = " + (100 - d1) + "% × " + U.rp(H1) + " = " + U.rp(x) + " dan y = " + (100 - d2) + "% × " + U.rp(H2) + " = " + U.rp(y) + "."
    };
  });

  pk("pk-waktu", "Waktu tempuh", 1.5, function (r) {
    var V = [40, 45, 50, 60, 72, 75, 80, 90], T = [1.5, 2, 2.5, 3, 3.5, 4];
    var v1 = r.pick(V), v2 = r.pick(V), t1 = r.pick(T), t2 = r.bool(0.3) ? t1 : t1 + r.pick([-0.5, 0.5]);
    if (v1 === v2 || t2 < 1) return null;
    var s1 = v1 * t1, s2 = v2 * t2;
    if (s1 % 1 !== 0 || s2 % 1 !== 0) return null;
    return {
      info: "Nilai x adalah waktu tempuh perjalanan " + n(s1) + " km dengan kecepatan tetap " + v1 + " km/jam, sedangkan y adalah waktu tempuh perjalanan " + n(s2) + " km dengan kecepatan tetap " + v2 + " km/jam (keduanya dalam jam).",
      rel: banding(t1, t2), kasus: [[t1, t2]],
      exp: "x = " + n(s1) + " : " + v1 + " = " + n(t1) + " jam dan y = " + n(s2) + " : " + v2 + " = " + n(t2) + " jam."
    };
  });

  /* ================= SOAL CERITA ================= */

  function dua(r) { return r.sample(U.NAMA, 2); }
  /* keterangan "(1 jam 30 menit)" hanya bila waktunya bukan jam bulat */
  function ketJam(t) { return t % 1 === 0 ? "" : " (" + durasi(t) + ")"; }
  function durasi(jam) {
    var m = Math.round(jam * 60), h = Math.floor(m / 60), s = m % 60;
    return (h ? h + " jam" : "") + (h && s ? " " : "") + (s ? s + " menit" : "");
  }

  reg("cerita", "cerita-papasan", "Kecepatan: berpapasan", 2, function (r) {
    return ulang(function () {
      var v1 = r.pick([40, 45, 50, 60]), v2 = r.pick([50, 60, 70, 75, 80, 90]), t = r.pick([1, 1.5, 2, 2.5, 3]);
      var D = (v1 + v2) * t;
      if (D % 1 !== 0 || v1 === v2 || (v1 * t) % 1 !== 0) return null;
      var T0 = 60 * r.int(6, 9) + r.pick([0, 15, 30, 45]), nm = dua(r);
      var awal = nm[0] + " berangkat dari kota P menuju kota Q dengan kecepatan " + v1 + " km/jam. Pada saat yang sama, " + nm[1] + " berangkat dari kota Q menuju kota P dengan kecepatan " + v2 + " km/jam melalui jalan yang sama. Jarak kedua kota " + n(D) + " km";
      var dasar = "Karena saling mendekat, kecepatan gabungan = " + v1 + " + " + v2 + " = " + (v1 + v2) + " km/jam. Waktu berpapasan = " + n(D) + " : " + (v1 + v2) + " = " + n(t) + " jam";
      if (r.bool(0.55)) {
        return {
          q: awal + " dan keduanya berangkat pukul " + U.jam(T0) + ". Mereka berpapasan pada pukul …",
          opts: U.pilihanAngka(r, T0 + t * 60, { fmt: U.jam, langkah: r.pick([15, 30]) }),
          exp: dasar + ketJam(t) + " setelah pukul " + U.jam(T0) + ", yaitu pukul " + U.jam(T0 + t * 60) + "."
        };
      }
      return {
        q: awal + ". Mereka berpapasan pada jarak … km dari kota P.",
        opts: U.pilihanAngka(r, v1 * t, { salah: [v2 * t, D / 2, v1 * (t + 0.5)], bulat: true, min: 5, langkah: r.pick([5, 10]) }),
        exp: dasar + ". Dalam waktu itu " + nm[0] + " menempuh " + v1 + " × " + n(t) + " = " + n(v1 * t) + " km dari kota P."
      };
    });
  });

  reg("cerita", "cerita-menyusul", "Kecepatan: menyusul", 2, function (r) {
    return ulang(function () {
      var v1 = r.pick([30, 40, 45, 50, 60]), v2 = v1 + r.pick([10, 15, 20, 30]), h = r.pick([0.5, 1, 1.5, 2]);
      var t = v1 * h / (v2 - v1);
      if ((t * 4) % 1 !== 0 || t > 6 || (v1 * h) % 1 !== 0) return null;
      var T0 = 60 * r.int(6, 9) + r.pick([0, 30]), nm = dua(r), temu = T0 + (h + t) * 60;
      return {
        q: nm[0] + " berangkat pukul " + U.jam(T0) + " dengan kecepatan " + v1 + " km/jam. " + nm[1] + " menyusul dari tempat yang sama pukul " + U.jam(T0 + h * 60) + " dengan kecepatan " + v2 + " km/jam melalui rute yang sama. " + nm[1] + " menyusul " + nm[0] + " pada pukul …",
        opts: U.pilihanAngka(r, temu, { fmt: U.jam, langkah: r.pick([15, 30]), salah: [T0 + t * 60] }),
        exp: "Saat " + nm[1] + " berangkat, " + nm[0] + " sudah menempuh " + v1 + " × " + n(h) + " = " + n(v1 * h) + " km. Selisih kecepatan " + (v2 - v1) + " km/jam, sehingga waktu menyusul = " + n(v1 * h) + " : " + (v2 - v1) + " = " + n(t) + " jam" + ketJam(t) + " sejak pukul " + U.jam(T0 + h * 60) + ", yaitu pukul " + U.jam(temu) + "."
      };
    });
  });

  reg("cerita", "cerita-kerjasama", "Pekerjaan bersama", 2, function (r) {
    var P = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 30, 5], [15, 30, 10], [9, 18, 6], [8, 24, 6], [10, 40, 8], [12, 60, 10], [18, 36, 12], [12, 36, 9], [15, 60, 12], [14, 35, 10], [21, 28, 12]];
    var e = r.pick(P), nm = dua(r), sat = r.pick(["hari", "jam"]);
    var kerja = r.pick(["mengecat sebuah gedung", "merapikan arsip satu ruangan", "memasukkan data sensus satu kelurahan", "memasang paving halaman kantor", "menyortir dokumen satu gudang"]);
    var a = e[0], b = e[1], t = e[2];
    if (r.bool()) { a = e[1]; b = e[0]; }
    var bagian = "Dalam 1 " + sat + " " + nm[0] + " menyelesaikan " + fr(1, a) + " pekerjaan dan " + nm[1] + " menyelesaikan " + fr(1, b) + " pekerjaan";
    if (r.bool(0.6)) {
      return {
        q: nm[0] + " dapat " + kerja + " dalam " + a + " " + sat + ", sedangkan " + nm[1] + " dapat menyelesaikan pekerjaan yang sama dalam " + b + " " + sat + ". Jika keduanya bekerja bersama, pekerjaan itu selesai dalam … " + sat + ".",
        opts: U.pilihanAngka(r, t, { salah: [(a + b) / 2, Math.abs(a - b), Math.min(a, b) - 1, t + 1, t - 1], bulat: true, min: 1, langkah: 1 }),
        exp: bagian + ". Bersama: " + fr(1, a) + " + " + fr(1, b) + " = " + fr(1, t) + " pekerjaan per " + sat + ", sehingga selesai dalam " + t + " " + sat + "."
      };
    }
    return {
      q: nm[0] + " dan " + nm[1] + " bersama-sama dapat " + kerja + " dalam " + t + " " + sat + ". Jika dikerjakan sendiri, " + nm[0] + " memerlukan " + a + " " + sat + ". Waktu yang diperlukan " + nm[1] + " untuk menyelesaikannya sendiri adalah … " + sat + ".",
      opts: U.pilihanAngka(r, b, { salah: [a - t, a + t, 2 * t, a * t], bulat: true, min: 1, langkah: r.pick([1, 2, 3]) }),
      exp: "Bagian " + nm[1] + " per " + sat + " = " + fr(1, t) + " − " + fr(1, a) + " = " + fr(1, b) + ", sehingga ia memerlukan " + b + " " + sat + "."
    };
  });

  reg("cerita", "cerita-pekerja", "Perbandingan berbalik nilai", 2, function (r) {
    return ulang(function () {
      if (r.bool()) {
        var p1 = r.int(6, 24), h1 = r.int(8, 30), h2 = h1 - r.int(2, 8);
        if (h2 < 3 || (p1 * h1) % h2 !== 0) return null;
        var p2 = p1 * h1 / h2, tambah = p2 - p1;
        if (tambah < 1 || tambah > 30) return null;
        return {
          q: "Sebuah pekerjaan dapat diselesaikan oleh " + p1 + " pekerja dalam " + h1 + " hari. Agar pekerjaan itu selesai dalam " + h2 + " hari, banyak pekerja yang harus ditambahkan adalah … orang.",
          opts: U.pilihanAngka(r, tambah, { salah: [p2, h1 - h2, p1 - tambah], bulat: true, min: 1, langkah: 1 }),
          exp: "Beban kerja = " + p1 + " × " + h1 + " = " + (p1 * h1) + " hari-orang. Untuk " + h2 + " hari diperlukan " + (p1 * h1) + " : " + h2 + " = " + p2 + " pekerja, sehingga tambahannya " + p2 + " − " + p1 + " = " + tambah + " orang."
        };
      }
      var p = r.int(8, 30), h = r.int(15, 40), x = r.int(4, h - 8), y = r.int(2, 6), sisa = h - x - y;
      if (sisa < 3 || (p * (h - x)) % sisa !== 0) return null;
      var perlu = p * (h - x) / sisa, tb = perlu - p;
      if (tb < 1 || tb > 40) return null;
      return {
        q: "Sebuah proyek direncanakan selesai dalam " + h + " hari oleh " + p + " pekerja. Setelah berjalan " + x + " hari, pekerjaan terhenti selama " + y + " hari. Agar proyek tetap selesai tepat waktu, banyak pekerja yang harus ditambahkan adalah … orang.",
        opts: U.pilihanAngka(r, tb, { salah: [perlu, y, tb + y], bulat: true, min: 1, langkah: 1 }),
        exp: "Sisa pekerjaan = " + p + " × (" + h + " − " + x + ") = " + (p * (h - x)) + " hari-orang. Sisa waktu = " + h + " − " + x + " − " + y + " = " + sisa + " hari, sehingga diperlukan " + (p * (h - x)) + " : " + sisa + " = " + perlu + " pekerja. Tambahannya " + perlu + " − " + p + " = " + tb + " orang."
      };
    });
  });

  reg("cerita", "cerita-umur", "Perbandingan umur", 2, function (r) {
    return ulang(function () {
      var nm = dua(r);
      if (r.bool()) {
        var k = r.int(2, 4), m = k + r.int(1, 4), t = r.int(2, 10);
        if ((t * (m - 1)) % (m - k) !== 0) return null;
        var c = t * (m - 1) / (m - k), a = k * c;
        if (c < 5 || c > 16 || a > 64 || c - t < 1) return null;
        var ortu = r.pick(["ayah", "ibu"]), tanyaOrtu = r.bool(0.6);
        return {
          q: "Saat ini umur " + ortu + " " + k + " kali umur anaknya. " + U.cap(String(t)) + " tahun yang lalu, umur " + ortu + " " + m + " kali umur anaknya. Umur " + (tanyaOrtu ? ortu : "anak") + " sekarang adalah … tahun.",
          opts: U.pilihanAngka(r, tanyaOrtu ? a : c, { salah: tanyaOrtu ? [a - t, a + t, m * c] : [c - t, c + t, a / m], bulat: true, min: 1, langkah: tanyaOrtu ? r.pick([2, 3, k]) : 1 }),
          exp: "Misalkan umur anak x, maka umur " + ortu + " " + k + "x. " + U.cap(String(t)) + " tahun lalu: " + k + "x − " + t + " = " + m + "(x − " + t + "), sehingga " + (m - k === 1 ? "" : (m - k) + "x = " + (t * (m - 1)) + " dan ") + "x = " + c + ". Umur anak " + c + " tahun dan umur " + ortu + " " + a + " tahun."
        };
      }
      var p = r.int(2, 6), q = p + r.int(1, 3), u = r.int(2, 9), lagi = r.int(2, 8);
      if (U.gcd(p, q) !== 1) return null;
      var pakaiSelisih = r.bool(), tua = q * u, muda = p * u;
      return {
        q: "Perbandingan umur " + nm[0] + " dan " + nm[1] + " saat ini " + p + " : " + q + ". " + (pakaiSelisih ? "Selisih umur mereka " + (tua - muda) : "Jumlah umur mereka " + (tua + muda)) + " tahun. Umur " + nm[1] + " " + lagi + " tahun yang akan datang adalah … tahun.",
        opts: U.pilihanAngka(r, tua + lagi, { salah: [tua, muda + lagi, tua - lagi], bulat: true, min: 1, langkah: r.pick([1, 2]) }),
        exp: (pakaiSelisih ? "Selisih perbandingan " + (q - p) + " bagian = " + (tua - muda) + " tahun" : "Jumlah perbandingan " + (p + q) + " bagian = " + (tua + muda) + " tahun") + ", sehingga 1 bagian = " + u + " tahun. Umur " + nm[1] + " sekarang " + q + " × " + u + " = " + tua + " tahun, dan " + lagi + " tahun lagi menjadi " + (tua + lagi) + " tahun."
      };
    });
  });

  reg("cerita", "cerita-untung", "Untung, rugi, dan diskon", 2.5, function (r) {
    var jenis = r.int(0, 2), barang = r.pick(["sebuah printer", "sebuah kursi kantor", "sepasang sepatu", "sebuah tas", "sebuah lemari arsip", "sebuah jam dinding"]);
    if (jenis === 0) {
      var B = 20000 * r.int(3, 40), p = r.pick([10, 15, 20, 25, 30, 40]), J = B * (100 + p) / 100;
      return {
        q: "Seorang pedagang membeli " + barang + " seharga " + U.rp(B) + " dan menjualnya dengan keuntungan " + p + "%. Harga jual barang tersebut adalah …",
        opts: U.pilihanAngka(r, J, { fmt: U.rp, salah: [B * p / 100, B * (100 - p) / 100, B + p * 1000], min: 1000, langkah: r.pick([5000, 10000, 20000]) }),
        exp: "Keuntungan = " + p + "% × " + U.rp(B) + " = " + U.rp(B * p / 100) + ". Harga jual = " + U.rp(B) + " + " + U.rp(B * p / 100) + " = " + U.rp(J) + "."
      };
    }
    if (jenis === 1) {
      var H = 50000 * r.int(2, 24), d1 = r.pick([10, 20, 25, 30, 40, 50]), d2 = r.pick([10, 20, 25]);
      var bayar = H * (100 - d1) * (100 - d2) / 10000;
      return {
        q: "Sebuah toko memberikan diskon " + d1 + "% untuk " + barang + " seharga " + U.rp(H) + ". Pemegang kartu anggota mendapat tambahan diskon " + d2 + "% dari harga setelah diskon pertama. Harga yang dibayar pemegang kartu anggota adalah …",
        opts: U.pilihanAngka(r, bayar, { fmt: U.rp, salah: [H * (100 - d1 - d2) / 100, H * (100 - d1) / 100], min: 1000, langkah: r.pick([5000, 10000, 12500]) }),
        exp: "Setelah diskon pertama: " + (100 - d1) + "% × " + U.rp(H) + " = " + U.rp(H * (100 - d1) / 100) + ". Setelah diskon kedua: " + (100 - d2) + "% × " + U.rp(H * (100 - d1) / 100) + " = " + U.rp(bayar) + ". Diskon bertingkat tidak boleh langsung dijumlahkan."
      };
    }
    var B2 = 20000 * r.int(3, 40), p2 = r.pick([10, 20, 25, 40, 50, 60]), J2 = B2 * (100 + p2) / 100;
    return {
      q: U.cap(barang) + " dijual seharga " + U.rp(J2) + ". Dari penjualan itu pedagang memperoleh keuntungan " + p2 + "% dari harga beli. Harga beli barang tersebut adalah …",
      opts: U.pilihanAngka(r, B2, { fmt: U.rp, salah: [J2 * (100 - p2) / 100, J2 - p2 * 1000], min: 1000, langkah: r.pick([5000, 10000, 20000]) }),
      exp: "Harga jual = " + (100 + p2) + "% × harga beli, sehingga harga beli = " + U.rp(J2) + " × 100 : " + (100 + p2) + " = " + U.rp(B2) + ". Mengurangkan " + p2 + "% langsung dari harga jual adalah kekeliruan yang sering terjadi."
    };
  });

  reg("cerita", "cerita-rata", "Rata-rata", 2, function (r) {
    return ulang(function () {
      if (r.bool()) {
        var k = r.int(9, 29), m = r.int(62, 84), delta = r.pick([-2, -1, 1, 2]), v = m + delta * (k + 1);
        if (v < 20 || v > 100) return null;
        return {
          q: "Rata-rata nilai ujian " + k + " peserta adalah " + m + ". Setelah satu peserta susulan ikut dihitung, rata-ratanya menjadi " + (m + delta) + ". Nilai peserta susulan tersebut adalah …",
          opts: U.pilihanAngka(r, v, { salah: [m + delta, m + delta * k, m - delta * (k + 1)], bulat: true, min: 0, langkah: r.pick([1, 2, 5]) }),
          exp: "Jumlah nilai semula = " + k + " × " + m + " = " + n(k * m) + ". Jumlah nilai setelah bertambah = " + (k + 1) + " × " + (m + delta) + " = " + n((k + 1) * (m + delta)) + ". Nilai peserta susulan = " + n((k + 1) * (m + delta)) + " − " + n(k * m) + " = " + v + "."
        };
      }
      var rs = r.pick([[1, 1], [1, 2], [2, 3], [1, 3], [3, 2], [1, 4], [3, 5]]), u = r.int(3, 9), n1 = rs[0] * u, n2 = rs[1] * u;
      var m2 = r.int(60, 78), diff = (rs[0] + rs[1]) * r.int(1, 3), m1 = m2 + diff;
      var gab = (n1 * m1 + n2 * m2) / (n1 + n2);
      if (gab % 1 !== 0 || m1 > 98) return null;
      return {
        q: "Rata-rata nilai " + n1 + " pegawai bagian A adalah " + m1 + ", sedangkan rata-rata nilai " + n2 + " pegawai bagian B adalah " + m2 + ". Rata-rata nilai seluruh pegawai kedua bagian tersebut adalah …",
        opts: U.pilihanAngka(r, gab, { salah: [(m1 + m2) / 2, m1 - 1, m2 + 1], bulat: true, langkah: 1 }),
        exp: "Jumlah nilai = " + n1 + " × " + m1 + " + " + n2 + " × " + m2 + " = " + n(n1 * m1 + n2 * m2) + ". Rata-rata gabungan = " + n(n1 * m1 + n2 * m2) + " : " + (n1 + n2) + " = " + gab + ". Rata-rata gabungan tidak sama dengan rata-rata dari kedua rata-rata bila jumlah anggotanya berbeda."
      };
    });
  });

  reg("cerita", "cerita-himpunan", "Himpunan (diagram Venn)", 2, function (r) {
    var K = r.pick([
      ["pegawai", "gemar membaca", "gemar berolahraga"], ["peserta seleksi", "lulus ambang batas TWK", "lulus ambang batas TIU"],
      ["warga", "memiliki sepeda motor", "memiliki mobil"], ["siswa", "mengikuti ekstrakurikuler pramuka", "mengikuti ekstrakurikuler paduan suara"],
      ["karyawan", "menguasai bahasa Inggris", "menguasai bahasa Mandarin"]
    ]);
    var c = r.int(4, 15), oa = r.int(5, 20), ob = r.int(5, 20), d = r.int(2, 10), N = oa + ob + c + d, a = oa + c, b = ob + c, tanya = r.int(0, 2);
    var awal = "Dari " + N + " " + K[0] + ", " + a + " orang " + K[1] + " dan " + b + " orang " + K[2] + ". ";
    if (tanya === 0) {
      return {
        q: awal + "Sebanyak " + d + " orang tidak termasuk keduanya. Banyak " + K[0] + " yang " + K[1] + " sekaligus " + K[2] + " adalah … orang.",
        opts: U.pilihanAngka(r, c, { salah: [a + b - N, oa, ob, c + d], bulat: true, min: 1, langkah: 1 }),
        exp: "Yang termasuk setidaknya salah satu = " + N + " − " + d + " = " + (N - d) + " orang. Irisan = " + a + " + " + b + " − " + (N - d) + " = " + c + " orang."
      };
    }
    if (tanya === 1) {
      return {
        q: awal + "Sebanyak " + c + " orang termasuk keduanya. Banyak " + K[0] + " yang tidak termasuk keduanya adalah … orang.",
        opts: U.pilihanAngka(r, d, { salah: [N - a - b + 2 * c, N - a - b, c - d], bulat: true, min: 1, langkah: 1 }),
        exp: "Yang termasuk setidaknya salah satu = " + a + " + " + b + " − " + c + " = " + (a + b - c) + " orang. Yang tidak termasuk keduanya = " + N + " − " + (a + b - c) + " = " + d + " orang."
      };
    }
    return {
      q: awal + "Sebanyak " + d + " orang tidak termasuk keduanya. Banyak " + K[0] + " yang hanya " + K[1] + " adalah … orang.",
      opts: U.pilihanAngka(r, oa, { salah: [a, c, ob, a - d], bulat: true, min: 1, langkah: 1 }),
      exp: "Irisan = " + a + " + " + b + " − (" + N + " − " + d + ") = " + c + " orang. Yang hanya " + K[1] + " = " + a + " − " + c + " = " + oa + " orang."
    };
  });

  reg("cerita", "cerita-bagi", "Perbandingan bertingkat", 2, function (r) {
    return ulang(function () {
      var rs = r.sample([1, 2, 3, 4, 5, 6, 7], 3), u = 5000 * r.int(2, 30), nm = r.sample(U.NAMA, 3);
      var g = U.gcd(U.gcd(rs[0], rs[1]), rs[2]);
      if (g !== 1) return null;
      var uang = rs.map(function (x) { return x * u; }), total = uang[0] + uang[1] + uang[2];
      var awal = "Perbandingan uang " + nm[0] + ", " + nm[1] + ", dan " + nm[2] + " adalah " + rs.join(" : ") + ". ";
      if (r.bool()) {
        return {
          q: awal + "Jumlah uang mereka " + U.rp(total) + ". Uang " + nm[1] + " adalah …",
          opts: U.pilihanAngka(r, uang[1], { fmt: U.rp, salah: [uang[0], uang[2], total / 3], min: 1000, langkah: u >= 50000 ? 10000 : 5000 }),
          exp: "Jumlah perbandingan = " + (rs[0] + rs[1] + rs[2]) + " bagian = " + U.rp(total) + ", sehingga 1 bagian = " + U.rp(u) + ". Uang " + nm[1] + " = " + rs[1] + " × " + U.rp(u) + " = " + U.rp(uang[1]) + "."
        };
      }
      var sel = Math.abs(uang[0] - uang[2]);
      return {
        q: awal + "Selisih uang " + nm[0] + " dan " + nm[2] + " adalah " + U.rp(sel) + ". Jumlah uang mereka bertiga adalah …",
        opts: U.pilihanAngka(r, total, { fmt: U.rp, salah: [uang[0] + uang[2], sel * 3, total - uang[1]], min: 1000, langkah: u >= 50000 ? 20000 : 10000 }),
        exp: "Selisih perbandingan " + Math.abs(rs[0] - rs[2]) + " bagian = " + U.rp(sel) + ", sehingga 1 bagian = " + U.rp(u) + ". Jumlah uang = " + (rs[0] + rs[1] + rs[2]) + " × " + U.rp(u) + " = " + U.rp(total) + "."
      };
    });
  });

  reg("cerita", "cerita-skala", "Skala peta", 1.5, function (r) {
    return ulang(function () {
      var S = r.pick([200000, 250000, 400000, 500000, 750000, 1000000, 1500000]), cm = r.int(2, 24), km = cm * S / 100000;
      var v = r.pick([30, 40, 45, 50, 60, 75, 80]), menit = km / v * 60;
      if (km % 1 !== 0 || menit % 5 !== 0 || menit < 10 || menit > 300) return null;
      if (r.bool(0.4)) {
        return {
          q: "Pada peta berskala 1 : " + n(S) + ", jarak dua kantor kecamatan adalah " + cm + " cm. Jarak sebenarnya kedua kantor tersebut adalah … km.",
          opts: U.pilihanAngka(r, km, { salah: [km * 10, km / 10, cm * S / 1000000 * 100], min: 1, langkah: r.pick([1, 2, 5]) }),
          exp: "Jarak sebenarnya = " + cm + " × " + n(S) + " cm = " + n(cm * S) + " cm = " + n(km) + " km (1 km = 100.000 cm)."
        };
      }
      return {
        q: "Pada peta berskala 1 : " + n(S) + ", jarak kota A dan kota B adalah " + cm + " cm. Jika jarak itu ditempuh dengan kecepatan rata-rata " + v + " km/jam, waktu tempuhnya adalah …",
        opts: U.pilihanAngka(r, menit, { fmt: function (m) { return durasi(m / 60); }, min: 5, langkah: r.pick([5, 10, 15]) }),
        exp: "Jarak sebenarnya = " + cm + " × " + n(S) + " cm = " + n(km) + " km. Waktu = " + n(km) + " : " + v + " jam = " + durasi(menit / 60) + "."
      };
    });
  });

  reg("cerita", "cerita-bunga", "Bunga tunggal", 1.5, function (r) {
    return ulang(function () {
      var M = 600000 * r.int(2, 30), p = r.pick([4, 5, 6, 8, 9, 10, 12]), b = r.pick([3, 4, 6, 8, 9, 10, 15, 18]);
      var bunga = M * p * b / 1200;
      if (bunga % 1000 !== 0) return null;
      var tanyaTotal = r.bool(0.6);
      return {
        q: "Seorang pegawai menabung " + U.rp(M) + " di koperasi dengan bunga tunggal " + p + "% per tahun. " + (tanyaTotal ? "Jumlah tabungannya" : "Besar bunga yang diterimanya") + " setelah " + b + " bulan adalah …",
        opts: U.pilihanAngka(r, tanyaTotal ? M + bunga : bunga, { fmt: U.rp, salah: tanyaTotal ? [M + M * p / 100, M + bunga * 2] : [M * p / 100, bunga * 2], min: 1000, langkah: bunga >= 200000 ? 20000 : r.pick([5000, 10000]) }),
        exp: "Bunga = " + U.rp(M) + " × " + p + "% × " + fr(b, 12) + " = " + U.rp(bunga) + "." + (tanyaTotal ? " Jumlah tabungan = " + U.rp(M) + " + " + U.rp(bunga) + " = " + U.rp(M + bunga) + "." : "")
      };
    });
  });

  reg("cerita", "cerita-pulangpergi", "Kecepatan rata-rata", 1.5, function (r) {
    var e = r.pick([[40, 60, 48], [30, 60, 40], [60, 90, 72], [20, 30, 24], [45, 90, 60], [50, 75, 60], [60, 120, 80], [40, 120, 60], [30, 70, 42], [36, 45, 40], [48, 80, 60]]);
    var nm = r.pick(U.NAMA), v1 = e[0], v2 = e[1];
    if (r.bool()) { v1 = e[1]; v2 = e[0]; }
    return {
      q: nm + " berkendara dari rumah ke kantor dengan kecepatan rata-rata " + v1 + " km/jam, lalu pulang melalui jalan yang sama dengan kecepatan rata-rata " + v2 + " km/jam. Kecepatan rata-rata " + nm + " untuk seluruh perjalanan pulang-pergi adalah … km/jam.",
      opts: U.pilihanAngka(r, e[2], { salah: [(v1 + v2) / 2, e[2] + 2, e[2] - 2], bulat: true, min: 1, langkah: r.pick([2, 3, 5]) }),
      exp: "Jarak pergi dan pulang sama, sehingga kecepatan rata-rata = (2 × " + v1 + " × " + v2 + ") : (" + v1 + " + " + v2 + ") = " + n(2 * v1 * v2) + " : " + (v1 + v2) + " = " + e[2] + " km/jam. Hasilnya bukan rata-rata biasa " + n((v1 + v2) / 2) + " km/jam karena waktu tempuh keduanya berbeda."
    };
  });

  reg("cerita", "cerita-peluang", "Peluang", 1.5, function (r) {
    return ulang(function () {
      var m = r.int(3, 7), k = r.int(2, 6), N = m + k, W = r.sample(["merah", "biru", "hijau", "kuning", "putih"], 2);
      var beda = r.bool(0.4);
      var ans = beda ? F(2 * m * k, N * (N - 1)) : F(m * (m - 1), N * (N - 1));
      var kand = beda
        ? [F(m * k, N * (N - 1)), F(2 * m * k, N * N), F(m * k, N * N), F(m, N), F(k, N), F(1, 2), F(m * (m - 1), N * (N - 1)), F(k * (k - 1), N * (N - 1))]
        : [F(m * m, N * N), F(m, N), F(m - 1, N - 1), F(m * (m - 1), N * N), F(2, N), F(k * (k - 1), N * (N - 1)), F(m - 1, N), F(2 * m * k, N * (N - 1))];
      var semua = N * (N - 1) / 2;
      return {
        q: "Sebuah kotak berisi " + m + " bola " + W[0] + " dan " + k + " bola " + W[1] + ". Dua bola diambil sekaligus secara acak. Peluang terambil " + (beda ? "dua bola berbeda warna" : "dua bola " + W[0]) + " adalah …",
        opts: pilihanPecahan(r, ans, kand),
        exp: "Banyak cara mengambil 2 dari " + N + " bola = " + fr(N + " × " + (N - 1), 2) + " = " + semua + ". " +
          (beda ? "Cara mengambil satu " + W[0] + " dan satu " + W[1] + " = " + m + " × " + k + " = " + (m * k) + ". Peluang = " + fr(m * k, semua)
            : "Cara mengambil 2 bola " + W[0] + " = " + fr(m + " × " + (m - 1), 2) + " = " + (m * (m - 1) / 2) + ". Peluang = " + fr(m * (m - 1) / 2, semua)) + (ans.d === semua ? "" : " = " + F.html(ans)) + "."
      };
    });
  });

  reg("cerita", "cerita-kombinasi", "Kaidah pencacahan", 1.5, function (r) {
    var k = r.int(5, 12), jenis = r.int(0, 4), ans, q, exp, salah;
    if (jenis === 0) {
      ans = k * (k - 1) / 2;
      q = r.bool()
        ? "Dalam sebuah rapat koordinasi hadir " + k + " orang. Jika setiap orang saling berjabat tangan tepat satu kali, banyak jabat tangan yang terjadi adalah …"
        : "Sebuah turnamen bulu tangkis antarinstansi diikuti " + k + " tim. Jika setiap tim bertanding tepat satu kali melawan setiap tim lain, banyak pertandingan yang berlangsung adalah …";
      exp = "Setiap pasangan dihitung satu kali tanpa memperhatikan urutan: " + fr(k + " × " + (k - 1), 2) + " = " + ans + ".";
      salah = [k * (k - 1), k * k, k * (k + 1) / 2, 2 * k, k, (k - 1) * (k - 2) / 2, ans - k, ans + k];
    } else if (jenis === 1) {
      ans = k * (k - 1) * (k - 2); q = "Dari " + k + " pegawai akan dipilih ketua, sekretaris, dan bendahara panitia. Banyak susunan pengurus yang mungkin adalah …";
      exp = "Jabatan berbeda sehingga urutan diperhatikan: " + k + " × " + (k - 1) + " × " + (k - 2) + " = " + n(ans) + ".";
      salah = [ans / 6, ans / 2, k * (k - 1), 3 * k, (k - 1) * (k - 2) * (k - 3), k * k * k, k * k * (k - 1), k * (k - 1) * (k - 1), (k + 1) * k * (k - 1)];
    } else if (jenis === 2) {
      ans = k * (k - 1) * (k - 2) / 6; q = "Dari " + k + " pegawai akan dipilih 3 orang untuk mengikuti pelatihan yang sama. Banyak cara memilih peserta pelatihan adalah …";
      exp = "Ketiga orang mendapat peran yang sama sehingga urutan tidak diperhatikan: " + fr(k + " × " + (k - 1) + " × " + (k - 2), "3 × 2 × 1") + " = " + n(ans) + ".";
      salah = [k * (k - 1) / 2, 3 * k, k, (k - 1) * (k - 2) * (k - 3) / 6, ans * 6, ans * 2, ans * 3, (k + 1) * k * (k - 1) / 6];
    } else if (jenis === 3) {
      var a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 5);
      ans = a * b * c;
      q = "Seorang pegawai memiliki " + a + " kemeja, " + b + " celana, dan " + c + " pasang sepatu yang semuanya berbeda. Banyak pasangan kemeja, celana, dan sepatu yang dapat ia kenakan adalah …";
      exp = "Setiap pilihan saling bebas sehingga dikalikan: " + a + " × " + b + " × " + c + " = " + ans + ".";
      salah = [a + b + c, a * b + c, a * b, b * c, a * c, a * b * c * 2, a * b * (c + 1), (a + 1) * b * c, a * (b + 1) * c];
    } else {
      var d = r.int(4, 7), pj = r.int(2, 3);
      ans = pj === 2 ? d * (d - 1) : d * (d - 1) * (d - 2);
      q = "Dari angka " + [1, 2, 3, 4, 5, 6, 7].slice(0, d).join(", ") + " akan disusun bilangan " + pj + " angka dengan angka yang tidak boleh berulang. Banyak bilangan yang dapat disusun adalah …";
      exp = "Angka tidak boleh berulang sehingga pilihan berkurang satu di setiap tempat: " + (pj === 2 ? d + " × " + (d - 1) : d + " × " + (d - 1) + " × " + (d - 2)) + " = " + ans + ".";
      salah = [Math.pow(d, pj), d * pj, ans / 2, pj === 2 ? d * (d - 1) / 2 : d * (d - 1), (d - 1) * (d - 2), ans + d, ans * 2, (d + 1) * d];
    }
    return { q: q, opts: U.pilihanAngka(r, ans, { salah: salah, bulat: true, min: 1, langkah: r.pick([1, 2, 5]) }), exp: exp };
  });

  reg("cerita", "cerita-senilai", "Perbandingan senilai", 1.5, function (r) {
    return ulang(function () {
      if (r.bool()) {
        var liter = r.int(3, 12), per = r.int(9, 18), km = liter * per, l2 = liter + r.int(2, 10);
        return {
          q: "Sebuah mobil dinas menghabiskan " + liter + " liter bahan bakar untuk menempuh " + km + " km. Dengan " + l2 + " liter bahan bakar, jarak yang dapat ditempuh mobil tersebut adalah … km.",
          opts: U.pilihanAngka(r, l2 * per, { salah: [km + (l2 - liter), l2 * (per + 1), l2 * (per - 1)], bulat: true, min: 1, langkah: r.pick([2, 5, per]) }),
          exp: "Setiap liter menempuh " + km + " : " + liter + " = " + per + " km, sehingga " + l2 + " liter menempuh " + l2 + " × " + per + " = " + (l2 * per) + " km."
        };
      }
      var rim = r.int(3, 9), harga = 1000 * r.int(42, 68), r2 = rim + r.int(2, 9);
      return {
        q: "Harga " + rim + " rim kertas adalah " + U.rp(rim * harga) + ". Harga " + r2 + " rim kertas yang sama adalah …",
        opts: U.pilihanAngka(r, r2 * harga, { fmt: U.rp, salah: [rim * harga + (r2 - rim) * 1000, (r2 - 1) * harga, (r2 + 1) * harga], min: 1000, langkah: r.pick([2000, 5000, 10000]) }),
        exp: "Harga 1 rim = " + U.rp(rim * harga) + " : " + rim + " = " + U.rp(harga) + ", sehingga harga " + r2 + " rim = " + r2 + " × " + U.rp(harga) + " = " + U.rp(r2 * harga) + "."
      };
    });
  });

  /* alat bantu yang dipakai ulang oleh js/gen-numerik-2.js */
  CPNS.alat = CPNS.alat || {};
  CPNS.alat.numerik = { ulang: ulang, fr: fr, tanda: tanda, lin: lin, banding: banding, pilihanPecahan: pilihanPecahan, pk: pk, durasi: durasi };
})(typeof window !== "undefined" ? window : globalThis);
