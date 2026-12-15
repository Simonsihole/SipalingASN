/* SipalingASN — pemeriksa bank soal dan pembuat soal otomatis
   Jalankan:  node tools/cek-bank.js
   - memuat semua skrip sesuai urutan di index.html (kecuali ui.js),
   - melaporkan soal bank yang formatnya salah,
   - menguji setiap pembuat soal ribuan kali (5 pilihan unik, tepat satu jawaban benar),
   - menyusun beberapa paket simulasi untuk memastikan jumlah soal lengkap. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const akar = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(akar, "index.html"), "utf8");
const skrip = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((s) => !s.endsWith("ui.js"));

let galat = 0;
function lapor(pesan) { galat++; console.log("  ✗ " + pesan); }

for (const s of skrip) {
  const file = path.join(akar, s);
  if (!fs.existsSync(file)) { console.log("  (dilewati, belum ada) " + s); continue; }
  try { vm.runInThisContext(fs.readFileSync(file, "utf8"), { filename: s }); }
  catch (e) { lapor(s + " gagal dimuat: " + e.message); }
}
const CPNS = globalThis.CPNS;
const ULANG = Number(process.argv[2]) || 1500;

console.log("\nBank soal");
CPNS.bank.galat.forEach((g) => lapor(g));
const idSeen = new Map();
CPNS.bank.items.forEach((it) => {
  if (idSeen.has(it.id)) lapor("id ganda: " + it.id);
  idSeen.set(it.id, 1);
  if (new Set(it.opts.map((o) => o.trim())).size !== 5) lapor(it.id + ": ada pilihan yang kembar");
});
for (const sub of CPNS.URUTAN) {
  const baris = CPNS.SUB[sub].topik.map((t) => t.key + " " + CPNS.bank.untuk(sub, t.key).length).join(" · ");
  console.log("  " + sub + ": " + baris);
}
console.log("  total " + CPNS.bank.items.length + " soal");

console.log("\nPembuat soal otomatis (" + ULANG + " percobaan per pembuat)");
function periksa(s, nama) {
  if (!s || typeof s.q !== "string" || !s.q) return "soal kosong";
  if (!Array.isArray(s.opts) || s.opts.length !== 5) return "jumlah pilihan bukan 5";
  if (new Set(s.opts.map((o) => o.t)).size !== 5) return "pilihan kembar: " + s.opts.map((o) => o.t).join(" | ").slice(0, 200);
  if (s.opts.filter((o) => o.s === 5).length !== 1) return "jawaban benar bukan tepat satu";
  if (s.opts.some((o) => o.s !== 0 && o.s !== 5)) return "skor pilihan tidak sah";
  const teks = s.q + " " + s.opts.map((o) => o.t).join(" ") + " " + s.exp;
  if (/undefined|NaN|Infinity|\[object/.test(teks)) return "teks rusak: " + teks.slice(0, 220);
  if (!s.exp) return "pembahasan kosong";
  return null;
}
for (const g of CPNS.gen.list) {
  if (!CPNS.adaTopik(g.sub, g.topic)) lapor(g.key + ": materi '" + g.topic + "' tidak ada di kisi-kisi");
  const posisi = [0, 0, 0, 0, 0], unik = new Set();
  let gagal = 0, contoh = "";
  const t0 = Date.now();
  for (let i = 0; i < ULANG; i++) {
    let s = null, err = null;
    try { s = g.make(CPNS.RNG("uji:" + g.key + ":" + i)); } catch (e) { err = e.message; }
    if (!err) err = periksa(s, g.key);
    if (err) { gagal++; if (!contoh) contoh = err; continue; }
    posisi[s.opts.findIndex((o) => o.s === 5)]++;
    unik.add(s.q + "|" + s.opts.find((o) => o.s === 5).t);
  }
  const ms = ((Date.now() - t0) / ULANG).toFixed(2);
  const baris = (g.sub + "/" + g.topic).padEnd(18) + g.key.padEnd(22) + " variasi " + String(unik.size).padStart(5) + "  posisi A–E " + posisi.join("/") + "  " + ms + " ms";
  if (gagal) lapor(baris + "  GAGAL " + gagal + "× → " + contoh); else console.log("  ✓ " + baris);
}

console.log("\nPaket simulasi");
{
  const kisi = CPNS.KISI;
  for (let i = 0; i < 6; i++) {
    const p = CPNS.engine.susun({ mode: "simulasi", kode: "UJI" + kisi + i, kisi });
    const n = { TWK: 0, TIU: 0, TKP: 0 };
    p.soal.forEach((s) => n[s.sub]++);
    if (n.TWK !== 30 || n.TIU !== 35 || n.TKP !== 45) lapor("kisi " + kisi + " paket " + i + ": jumlah soal " + JSON.stringify(n));
    const ulang = CPNS.engine.susun({ mode: "simulasi", kode: "UJI" + kisi + i, kisi });
    if (JSON.stringify(ulang.soal) !== JSON.stringify(p.soal)) lapor("kode paket yang sama menghasilkan soal berbeda");
    p.soal.forEach((s) => {
      if (s.sub === "TKP") { if (s.opts.map((o) => o.s).sort().join("") !== "12345") lapor(s.id + ": bobot TKP rusak"); }
      else if (s.opts.filter((o) => o.s === 5).length !== 1) lapor(s.id + ": jawaban benar bukan tepat satu");
    });
  }
  console.log("  ✓ kisi-kisi " + kisi + ": 6 paket, masing-masing 30 TWK + 35 TIU + 45 TKP");
}
const sp = CPNS.engine.susun({ mode: "sprint", kode: "UJISPRINT", kisi: CPNS.KISI });
if (sp.soal.length !== 22) lapor("sprint berisi " + sp.soal.length + " soal");
else console.log("  ✓ sprint: 22 soal");

console.log(galat ? "\nAda " + galat + " masalah. Perbaiki lalu jalankan lagi." : "\nSemua pemeriksaan lolos.");
process.exit(galat ? 1 : 0);
