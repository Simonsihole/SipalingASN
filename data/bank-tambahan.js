/* SipalingASN — bank soal tambahan milik Anda
   ------------------------------------------------------------------
   Tulis soal Anda sendiri di dalam tanda [ ] di bawah, simpan, lalu muat ulang halaman.
   Tidak perlu build dan tidak perlu AI: soal langsung ikut diacak ke dalam paket.

   Aturan singkat
   - id    : bebas, asal unik (misalnya "saya-001").
   - sub   : "TWK", "TIU", atau "TKP".
   - topic : TWK → nasionalisme | integritas | belanegara | pilar | bahasa
             TIU → silogisme | induktif | analogi | analitis | berhitung | deret | pk | cerita
                   | fig-serial | fig-analogi | fig-matriks | fig-beda
             TKP → pelayanan | jejaring | sosbud | tik | profesional | antiradikal
   - q     : teks soal. opts : tepat 5 pilihan, tanpa huruf A–E (huruf diberikan otomatis).
   - TWK/TIU memakai ans  : nomor pilihan yang benar, dihitung dari 0 (0 = pilihan pertama).
   - TKP     memakai w    : bobot tiap pilihan, angka 1–5 masing-masing sekali (5 = terbaik).
   - exp   : pembahasan (boleh dikosongkan).
   - fixed : true bila urutan pilihan tidak boleh diacak.

   Setelah menyunting, jalankan  node tools/cek-bank.js  untuk memeriksa kesalahan ketik.

   Contoh (hapus tanda // di depannya untuk mengaktifkan):

   // { id: "saya-001", sub: "TWK", topic: "pilar",
   //   q: "Semboyan Bhinneka Tunggal Ika tertulis pada …",
   //   opts: ["pita yang dicengkeram Garuda", "perisai di dada Garuda", "sayap kanan Garuda", "ekor Garuda", "leher Garuda"],
   //   ans: 0,
   //   exp: "Semboyan tertulis pada pita putih yang dicengkeram kaki Garuda." },

   // { id: "saya-002", sub: "TKP", topic: "pelayanan",
   //   q: "Seorang warga datang lima menit sebelum loket tutup. Sikap Anda adalah …",
   //   opts: ["Melayani sampai selesai", "Meminta datang besok", "Melayani bila berkasnya sedikit", "Menyerahkan kepada rekan", "Menutup loket lebih awal"],
   //   w: [5, 2, 4, 3, 1],
   //   exp: "Orientasi pelayanan: warga yang datang pada jam layanan tetap dilayani sampai tuntas." },
*/
CPNS.bank.add([

], "tambahan");
