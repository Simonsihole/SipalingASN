/* ============================================================
   BANK SOAL TKP — GELOMBANG 2  (Tes Karakteristik Pribadi)
   ------------------------------------------------------------
   Berkas ini boleh disunting langsung dengan editor teks apa pun.
   Tidak ada proses "build": simpan, muat ulang halaman, selesai.
   Mesin try-out mengambil soal secara acak dan mengacak urutan
   pilihannya, jadi cukup tambah/ubah soal di sini.

   FORMAT SETIAP SOAL
     id    : kode unik, mis. "tkp-pel-101". Gelombang 2 memakai
             nomor 101 ke atas supaya tidak bentrok dengan
             bank-tkp.js (gelombang 1).
     sub   : selalu "TKP"
     topic : salah satu dari
               "pelayanan"   – pelayanan publik
               "jejaring"    – jejaring kerja
               "sosbud"      – sosial budaya
               "tik"         – adaptasi terhadap perkembangan TIK
               "profesional" – profesionalisme
               "antiradikal" – anti-radikalisme
     q     : situasi kerja dari sudut pandang "Anda"
     opts  : tepat 5 pilihan, TANPA huruf A–E di depannya
     w     : bobot tiap pilihan, sejajar dengan opts; kelima angka
             1–5 dipakai masing-masing satu kali
             (5 = paling tepat … 1 = paling kurang tepat)
     exp   : pembahasan singkat; sebut pilihan lewat isinya,
             bukan lewat huruf atau urutan (urutan diacak mesin)

   CATATAN PENULISAN
     • String memakai tanda kutip ganda. Kutipan di dalam teks
       memakai “ ” atau tanda kutip tunggal.
     • Menambah soal: salin satu blok { … }, ganti id, lalu isi
       q, opts, w, dan exp. Jangan lupa koma di antara blok.
   ============================================================ */

CPNS.bank.add([
  /* ── PELAYANAN PUBLIK ── */
  {
    id: "tkp-pel-101", sub: "TKP", topic: "pelayanan",
    q: "Anda petugas pendaftaran di puskesmas. Seorang ibu datang membawa balita yang demam tinggi, tetapi kartu jaminan kesehatannya tertinggal di rumah dan antrean sedang ramai. Sikap Anda adalah …",
    opts: [
      "Mendaftarkan anak itu lebih dulu agar segera diperiksa, lalu meminta ibunya menyusulkan data kartu hari itu juga.",
      "Menyarankan ibu itu pulang mengambil kartu terlebih dahulu karena pendaftaran tanpa kartu akan menyulitkan proses klaim puskesmas.",
      "Mengantar anak itu ke ruang periksa, sedangkan urusan pendaftarannya Anda titipkan kepada rekan yang bertugas di loket sebelah.",
      "Meminta ibu itu menunggu sesuai nomor antrean karena semua pasien pada dasarnya datang dengan keluhan masing-masing.",
      "Menanyakan kepada kepala puskesmas apakah pasien tanpa kartu boleh didaftarkan, lalu menunggu arahannya sebelum melayani."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur orientasi pelayanan pada kebutuhan mendesak warga. Mendahulukan pemeriksaan sambil tetap menuntaskan administrasi pada hari yang sama menolong pasien tanpa mengabaikan prosedur; membiarkannya menunggu sesuai antrean mengabaikan kondisi darurat anak."
  },
  {
    id: "tkp-pel-102", sub: "TKP", topic: "pelayanan",
    q: "Di kantor pertanahan, seorang pemohon sudah tiga kali datang karena setiap kali diberi tahu kekurangan berkas yang berbeda oleh petugas yang berbeda. Hari ini Anda yang melayani dan ternyata masih ada satu kekurangan. Sikap Anda adalah …",
    opts: [
      "Menjelaskan kekurangan yang tersisa dengan sopan dan meminta maaf atas ketidaknyamanan yang ia alami selama tiga kali kedatangan.",
      "Memeriksa seluruh berkasnya, menuliskan semua kekurangan dalam satu daftar, lalu mengusulkan daftar periksa baku kepada atasan.",
      "Memeriksa seluruh berkasnya secara menyeluruh dan menuliskan semua kekurangan dalam satu catatan agar ia cukup datang sekali lagi.",
      "Menyampaikan bahwa kekurangan sebelumnya disampaikan petugas lain sehingga Anda hanya dapat menjelaskan temuan hari ini.",
      "Menerima berkasnya apa adanya supaya ia tidak kecewa lagi, sementara kekurangannya dibiarkan diurus bagian berikutnya."
    ],
    w: [3, 5, 4, 2, 1],
    exp: "Mengukur orientasi pada kepuasan masyarakat dan perbaikan layanan. Memeriksa tuntas sekaligus mengusulkan daftar periksa baku menyelesaikan masalah pemohon dan mencegahnya terulang; meloloskan berkas yang belum lengkap hanya memindahkan masalah dan menyalahi prosedur."
  },
  {
    id: "tkp-pel-103", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di kantor imigrasi. Seorang pemohon paspor yang pekan depan harus berangkat berobat ke luar negeri meminta permohonannya dipercepat, tetapi kuota layanan percepatan hari itu sudah habis. Sikap Anda adalah …",
    opts: [
      "Menyampaikan bahwa kuota hari itu sudah habis dan menyarankannya mencoba mendaftar kembali melalui aplikasi pada hari berikutnya.",
      "Mencatat permohonannya dan memastikan ia memperoleh slot percepatan paling awal pada hari kerja berikutnya.",
      "Memeriksa surat rujukan medisnya, lalu mengajukannya kepada atasan melalui mekanisme layanan prioritas untuk keadaan darurat.",
      "Menawarkan untuk menyelipkan berkasnya ke antrean hari itu secara diam-diam karena alasannya menyangkut kesehatan.",
      "Menjelaskan alur layanan percepatan beserta syaratnya secara rinci supaya ia dapat menyiapkan diri untuk mendaftar ulang."
    ],
    w: [2, 4, 5, 1, 3],
    exp: "Mengukur kemampuan memberi solusi sesuai aturan. Memakai mekanisme prioritas resmi setelah memverifikasi kondisi daruratnya menjawab kebutuhan pemohon tanpa melanggar ketentuan; menyelipkan berkas secara diam-diam tidak adil bagi pemohon lain dan menyalahi prosedur."
  },
  {
    id: "tkp-pel-104", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di dinas sosial. Seorang warga yang rumahnya nyaris roboh datang dengan emosi karena namanya tidak tercantum dalam daftar penerima bantuan, sedangkan tetangganya yang lebih mampu justru menerima. Sikap Anda adalah …",
    opts: [
      "Menenangkannya, lalu menjelaskan bahwa daftar penerima ditetapkan berdasarkan data yang dikirim oleh pemerintah desa.",
      "Menyampaikan bahwa daftar sudah final sehingga keberatannya baru dapat diproses pada pendataan tahun depan.",
      "Mendengarkan keluhannya sampai selesai dan mencatat datanya agar diusulkan pada pemutakhiran data periode berikutnya.",
      "Mendengarkan keluhannya, mencatat datanya untuk verifikasi lapangan, dan meneruskan dugaan salah sasaran lewat jalur pengaduan resmi.",
      "Menyarankannya menyampaikan keberatan itu kepada kepala desa karena pendataan awal dilakukan di tingkat desa."
    ],
    w: [3, 1, 4, 5, 2],
    exp: "Mengukur empati dan tanggung jawab atas ketepatan layanan. Mencatat untuk verifikasi lapangan sekaligus meneruskan dugaan salah sasaran menangani kebutuhan warga dan akar masalah datanya; menyatakan daftar sudah final menutup hak warga untuk dikoreksi."
  },
  {
    id: "tkp-pel-105", sub: "TKP", topic: "pelayanan",
    q: "Kantor pelayanan pajak daerah tempat Anda bekerja kini hanya menerima pembayaran nontunai. Seorang pedagang kecil datang membawa uang tunai dan mengaku tidak memiliki rekening maupun dompet digital. Sikap Anda adalah …",
    opts: [
      "Menjelaskan bahwa aturan pembayaran nontunai berlaku bagi semua orang dan memintanya kembali setelah memiliki rekening.",
      "Menunjukkan lokasi bank terdekat agar ia dapat menyetorkan uangnya di sana, lalu melanjutkan pelayanan pemohon berikutnya.",
      "Menerima uang tunainya dan membayarkannya lewat rekening pribadi Anda supaya urusannya cepat selesai.",
      "Mengarahkannya ke gerai mitra pembayaran resmi di dekat kantor dan menjelaskan langkah-langkahnya dengan bahasa sederhana.",
      "Mendampinginya membayar di gerai mitra resmi sampai berhasil, lalu mencatat kendala itu sebagai masukan layanan."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur orientasi pelayanan yang inklusif. Mendampingi sampai pembayaran berhasil melalui kanal resmi dan mencatat kendalanya menuntaskan kebutuhan warga sekaligus memperbaiki layanan; memakai rekening pribadi mencampur uang wajib pajak dengan milik sendiri dan rawan disalahgunakan."
  },
  {
    id: "tkp-pel-106", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di perpustakaan daerah. Seorang pengunjung tunanetra ingin meminjam buku untuk bahan kuliahnya, tetapi koleksi braille dan buku audio yang tersedia sangat sedikit. Yang Anda lakukan …",
    opts: [
      "Mencarikan versi audio atau digital yang dapat dibacakan aplikasi, lalu mengusulkan penambahan koleksi aksesibel kepada pimpinan.",
      "Menunjukkan rak koleksi braille yang tersedia dan mempersilakannya memilih sendiri judul yang paling mendekati kebutuhan kuliahnya.",
      "Menawarkan diri membacakan bagian buku yang ia perlukan pada waktu luang Anda selama beberapa hari ke depan.",
      "Menyarankannya mencoba perpustakaan kampus atau perpustakaan lain yang koleksi braillenya mungkin lebih lengkap.",
      "Menjelaskan bahwa koleksi untuk tunanetra memang terbatas sehingga kebutuhannya belum dapat dilayani di tempat Anda."
    ],
    w: [5, 3, 4, 2, 1],
    exp: "Mengukur pelayanan bagi kelompok rentan. Mencarikan format yang dapat diakses lalu mengusulkan penambahan koleksi memenuhi kebutuhan saat ini dan memperbaiki layanan ke depan; sekadar menyatakan tidak dapat melayani menutup akses pengunjung tanpa upaya apa pun."
  },
  {
    id: "tkp-pel-107", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga memerlukan surat keterangan dari kelurahan untuk pendaftaran beasiswa anaknya yang ditutup sore ini. Lurah yang berwenang menandatangani sedang rapat di kecamatan. Yang Anda lakukan …",
    opts: [
      "Menyiapkan surat sampai siap ditandatangani dan meminta warga menunggu di kantor hingga lurah kembali dari rapat kecamatan.",
      "Menyiapkan suratnya, lalu menghubungi lurah untuk meminta arahan dan tanda tangan pejabat yang berwenang mewakili.",
      "Membubuhkan stempel dan tanda tangan atas nama lurah karena isi suratnya memang benar dan warga sedang terdesak waktu.",
      "Menjelaskan bahwa lurah sedang tidak di tempat dan menyarankan warga meminta perpanjangan waktu kepada panitia beasiswa.",
      "Meminta warga datang kembali esok pagi karena surat tidak dapat diterbitkan tanpa tanda tangan lurah."
    ],
    w: [4, 5, 1, 3, 2],
    exp: "Mengukur inisiatif menyelesaikan kebutuhan warga dalam batas kewenangan. Menyiapkan surat lalu mengupayakan tanda tangan pejabat yang berwenang menjawab tenggat warga tanpa melampaui wewenang; menandatangani atas nama lurah merupakan pemalsuan."
  },
  {
    id: "tkp-pel-108", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di posko pengungsian banjir. Beberapa pengungsi dari blok belakang mengeluh selalu kebagian makanan paling akhir dan kadang tidak kebagian sama sekali. Yang Anda lakukan …",
    opts: [
      "Meminta mereka bersabar dan menjelaskan bahwa jumlah relawan dapur umum memang sedang sangat terbatas.",
      "Menyarankan mereka datang lebih awal ke titik pembagian supaya tidak kehabisan jatah makanan seperti hari-hari sebelumnya.",
      "Mendata jumlah pengungsi tiap blok, lalu mengatur pembagian per blok dan melaporkannya kepada koordinator posko.",
      "Mengantarkan sendiri jatah makanan ke blok belakang pada pembagian berikutnya agar mereka pasti kebagian.",
      "Menganggap keluhan seperti itu wajar dalam kondisi darurat dan melanjutkan pembagian seperti biasa."
    ],
    w: [3, 2, 5, 4, 1],
    exp: "Mengukur keadilan dan orientasi solusi dalam pelayanan darurat. Mendata per blok dan menata ulang pembagian menyelesaikan akar ketimpangan secara sistematis; menganggap keluhan itu wajar membiarkan sebagian pengungsi terus tidak terlayani."
  },
  {
    id: "tkp-pel-109", sub: "TKP", topic: "pelayanan",
    q: "Seorang warga melapor ke loket Anda bahwa ayahnya yang terbaring sakit belum memiliki KTP elektronik, padahal dokumen itu diperlukan untuk mengurus jaminan kesehatan. Ayahnya tidak mungkin dibawa ke kantor. Yang Anda lakukan …",
    opts: [
      "Menjelaskan bahwa perekaman hanya dapat dilakukan di kantor dan menyarankan keluarga mengupayakan kendaraan untuk membawanya.",
      "Memberikan nomor layanan pengaduan dinas agar keluarga dapat menanyakan sendiri kemungkinan adanya layanan khusus.",
      "Menyampaikan bahwa urusan jaminan kesehatan bukan kewenangan kantor Anda sehingga Anda tidak dapat membantu.",
      "Mendaftarkannya pada layanan perekaman keliling dan mengoordinasikan kunjungan petugas ke rumahnya secepat mungkin.",
      "Mencatat alamat dan nomor teleponnya, lalu berjanji mengabari bila ada jadwal layanan keliling ke wilayahnya."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur orientasi pelayanan yang menjangkau warga rentan. Mendaftarkan dan mengoordinasikan kunjungan perekaman memastikan hak warga terpenuhi; berlindung di balik alasan bukan kewenangan mengabaikan kebutuhan yang sebenarnya dapat dibantu."
  },
  {
    id: "tkp-pel-110", sub: "TKP", topic: "pelayanan",
    q: "Anda petugas meja bantuan penerimaan murid baru di dinas pendidikan. Seorang ayah datang dengan panik karena akun pendaftaran anaknya terkunci, sedangkan pendaftaran ditutup dua jam lagi dan antrean masih panjang. Sikap Anda adalah …",
    opts: [
      "Memberinya panduan tertulis cara memulihkan akun agar ia dapat mencobanya sendiri sambil Anda melayani antrean berikutnya.",
      "Memintanya mengantre ulang dari belakang karena pemulihan akun memakan waktu lebih lama daripada layanan lain.",
      "Menyarankannya menghubungi operator sekolah tujuan yang mungkin dapat membantu membuka akunnya.",
      "Langsung memulihkan akunnya saat itu juga walaupun pemohon lain harus menunggu sedikit lebih lama.",
      "Memulihkan akunnya segera sampai ia berhasil masuk, lalu meminta rekan membuka meja tambahan untuk kasus serupa."
    ],
    w: [3, 1, 2, 4, 5],
    exp: "Mengukur ketanggapan dan pengelolaan layanan pada saat genting. Menuntaskan kasus mendesak sambil menambah meja bantuan menyelamatkan hak pendaftar tanpa mengorbankan antrean; menyuruhnya mengantre ulang berisiko membuat anak itu gagal mendaftar."
  },
  {
    id: "tkp-pel-111", sub: "TKP", topic: "pelayanan",
    q: "Anda dijadwalkan memberi layanan keliling di sebuah dusun terpencil. Di tengah jalan kendaraan dinas tidak dapat melintas karena longsor, padahal warga sudah berkumpul di balai dusun. Yang Anda lakukan …",
    opts: [
      "Mengabari kepala dusun, melanjutkan perjalanan dengan cara lain bila aman, atau langsung menyepakati jadwal pengganti.",
      "Menghubungi kepala dusun untuk meminta maaf dan menyepakati jadwal pengganti dalam pekan yang sama.",
      "Kembali ke kantor dan melaporkan kendala itu kepada atasan agar kunjungan dijadwalkan ulang oleh bagian perencanaan program.",
      "Menunggu di lokasi longsor sampai ada kepastian apakah jalan dapat dilewati kendaraan pada hari itu juga.",
      "Membatalkan kunjungan karena kondisi alam berada di luar kendali Anda, lalu menunggu jadwal rutin bulan berikutnya."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur komitmen menuntaskan layanan dalam keterbatasan. Memberi kabar, mengupayakan cara lain yang aman, dan menyiapkan jadwal pengganti menunjukkan tanggung jawab kepada warga yang sudah menunggu; membatalkan begitu saja merugikan warga selama sebulan penuh."
  },
  {
    id: "tkp-pel-112", sub: "TKP", topic: "pelayanan",
    q: "Di poliklinik RSUD tempat Anda bertugas, seorang pasien peserta jaminan kesehatan menuduh petugas mendahulukan pasien umum. Setelah Anda periksa, urutan panggilan memang sempat keliru karena kesalahan input. Sikap Anda adalah …",
    opts: [
      "Menjelaskan bahwa urutan dipanggil oleh sistem sehingga kekeliruan seperti itu berada di luar kendali petugas poliklinik.",
      "Mengakui kekeliruan, meminta maaf, memulihkan urutannya, lalu melaporkan kesalahan input itu agar diperbaiki.",
      "Meminta maaf atas kekeliruan itu dan segera memanggilnya masuk supaya keluhannya tidak berlarut-larut.",
      "Menenangkannya dan menegaskan bahwa rumah sakit tidak pernah membedakan pasien berdasarkan cara pembayarannya.",
      "Meminta pasien itu tidak membuat gaduh karena tuduhannya dapat mengganggu kenyamanan pasien lain."
    ],
    w: [2, 5, 4, 3, 1],
    exp: "Mengukur akuntabilitas dalam pelayanan. Mengakui kekeliruan, memulihkan hak pasien, dan melaporkan sumber kesalahan menyelesaikan keluhan sekaligus mencegahnya terulang; meminta pasien diam mengabaikan keluhan yang ternyata berdasar."
  },
  {
    id: "tkp-pel-113", sub: "TKP", topic: "pelayanan",
    q: "Di dinas lingkungan hidup, Anda menerima pengaduan warga tentang bau limbah dari sebuah pabrik. Menurut catatan, aduan serupa sudah masuk tiga kali tanpa tindak lanjut karena petugas pemeriksa terbatas. Yang Anda lakukan …",
    opts: [
      "Mencatat aduan itu, lalu meminta atasan memasukkan lokasi tersebut ke jadwal pemeriksaan lapangan yang terdekat.",
      "Mencatat aduan sesuai prosedur dan menyampaikan kepada warga bahwa laporannya akan diproses menurut urutan antrean.",
      "Menggabungkan aduan berulang itu menjadi laporan prioritas kepada atasan, lalu mengabari warga tentang tindak lanjutnya.",
      "Menjelaskan keterbatasan jumlah petugas pemeriksa dan banyaknya lokasi supaya warga memahami mengapa aduannya belum ditangani.",
      "Menyarankan warga menyampaikan keluhannya langsung kepada pengelola pabrik supaya lebih cepat ditanggapi."
    ],
    w: [4, 3, 5, 2, 1],
    exp: "Mengukur tanggung jawab menindaklanjuti pengaduan. Menggabungkan aduan berulang menjadi laporan prioritas dan memberi kabar balik kepada warga mendorong penyelesaian nyata; melempar warga kepada pihak pabrik melepaskan fungsi pengawasan instansi."
  },
  {
    id: "tkp-pel-114", sub: "TKP", topic: "pelayanan",
    q: "Seorang peneliti dari luar pulau hanya memiliki satu hari untuk menelusuri arsip di kantor kearsipan tempat Anda bekerja. Menurut prosedur, permohonan salinan arsip diproses tiga hari kerja. Sikap Anda adalah …",
    opts: [
      "Mengizinkannya memotret seluruh arsip secara bebas tanpa formulir supaya ia tidak perlu menunggu proses penyalinan.",
      "Menjelaskan prosedur tiga hari kerja dan menyarankannya memperpanjang masa tinggal bila tetap memerlukan salinan.",
      "Menerima permohonannya sesuai prosedur dan memberi tahu bahwa salinan dapat diambil oleh orang yang ia beri kuasa.",
      "Membantu penelusurannya hari itu, memproses permohonan sesuai prosedur, dan menawarkan pengiriman salinan resminya.",
      "Mendampinginya menelusuri arsip sepanjang hari agar ia dapat mencatat sebanyak mungkin informasi yang dibutuhkan penelitiannya."
    ],
    w: [1, 2, 3, 5, 4],
    exp: "Mengukur keluwesan layanan tanpa menabrak aturan. Membantu penelusuran lalu mengirimkan salinan resmi memenuhi kebutuhan pengguna sambil menjaga prosedur; membiarkan pemotretan tanpa formulir mengabaikan ketentuan akses dan keamanan arsip."
  },
  {
    id: "tkp-pel-115", sub: "TKP", topic: "pelayanan",
    q: "Anda petugas pendataan statistik. Seorang pemilik usaha kecil menolak diwawancarai karena khawatir datanya dipakai untuk menagih pajak, sedangkan target pendataan Anda hari itu masih jauh. Sikap Anda adalah …",
    opts: [
      "Mengisi kuesioner berdasarkan perkiraan dari pengamatan luar tokonya agar target hari itu tetap tercapai.",
      "Melewati usaha tersebut dan mencatatnya sebagai responden yang menolak agar waktu pendataan tidak terbuang.",
      "Menjelaskan tujuan pendataan sambil menunjukkan surat tugas, lalu menghormati keputusannya bila ia tetap menolak.",
      "Meninggalkan brosur penjelasan dan nomor kontak kantor supaya ia dapat bertanya kapan saja bila berubah pikiran.",
      "Menjelaskan jaminan kerahasiaan data dengan bahasa sederhana sambil menunjukkan surat tugas, lalu menawarkan waktu lain yang ia pilih."
    ],
    w: [1, 2, 4, 3, 5],
    exp: "Mengukur kesabaran dan integritas dalam melayani masyarakat. Menjelaskan kerahasiaan data dan menyesuaikan waktu responden membangun kepercayaan tanpa memaksa; mengarang isian kuesioner merusak mutu data dan melanggar etika petugas."
  },
  {
    id: "tkp-pel-116", sub: "TKP", topic: "pelayanan",
    q: "Anda bertugas di instalasi farmasi RSUD. Obat rutin seorang pasien penyakit kronis sedang kosong, padahal pasien itu datang dari kecamatan yang jauh. Yang Anda lakukan …",
    opts: [
      "Menghubungi dokter penulis resep untuk obat pengganti, lalu memberi kepastian kapan sisa obatnya dapat diambil.",
      "Menyampaikan bahwa obat sedang kosong dan memintanya datang kembali pekan depan untuk mengecek ketersediaannya.",
      "Memberikan salinan resep supaya ia dapat menebus obat tersebut di apotek luar dengan biaya sendiri.",
      "Memberikan obat lain yang menurut Anda khasiatnya mirip supaya ia tidak pulang dengan tangan kosong.",
      "Mencatat nomor teleponnya dan berjanji menghubunginya begitu persediaan obat tersebut sudah tersedia kembali di instalasi."
    ],
    w: [5, 2, 3, 1, 4],
    exp: "Mengukur orientasi solusi sesuai kewenangan. Berkonsultasi dengan dokter dan memberi kepastian pengambilan menjaga keselamatan pasien sekaligus menghemat perjalanannya; mengganti obat atas keputusan sendiri melampaui wewenang dan membahayakan pasien."
  },

  /* ── JEJARING KERJA ── */
  {
    id: "tkp-jej-101", sub: "TKP", topic: "jejaring",
    q: "Anda anggota tim proyek lintas kementerian. Data dari kementerian mitra berformat berbeda sehingga tidak dapat langsung digabungkan, dan narahubung mereka keberatan mengubah format karena sibuk. Yang Anda lakukan …",
    opts: [
      "Mengubah sendiri format data mereka setiap kali dikirim supaya pekerjaan tim tidak tertunda oleh urusan teknis.",
      "Mengajak narahubungnya menyepakati format bersama yang ringan bagi kedua pihak dan menawarkan templat siap pakai.",
      "Membuat templat format, lalu mengirimkannya kepada narahubung dengan permintaan agar dipakai pada pengiriman berikutnya.",
      "Melaporkan keberatan narahubung itu kepada ketua tim supaya diselesaikan pada tingkat pimpinan.",
      "Menunda penggabungan data sampai kementerian mitra bersedia mengirim ulang dalam format yang diminta."
    ],
    w: [3, 5, 4, 2, 1],
    exp: "Mengukur kemampuan membangun kesepakatan kerja dengan mitra. Menyepakati format bersama dan meringankan pihak mitra dengan templat menyelesaikan akar masalah sambil menjaga hubungan; menunda penggabungan data menyandera pekerjaan seluruh tim."
  },
  {
    id: "tkp-jej-102", sub: "TKP", topic: "jejaring",
    q: "Program imunisasi puskesmas Anda sepi peminat di satu desa. Kepala desanya bersikap dingin karena merasa tidak pernah dilibatkan dalam perencanaan kegiatan. Yang Anda lakukan …",
    opts: [
      "Meminta kepala puskesmas mengirim surat resmi kepada kepala desa supaya program tetap didukung oleh perangkat desa.",
      "Mengundang kepala desa hadir pada kegiatan berikutnya dan memberinya kesempatan menyampaikan sambutan.",
      "Menemui kepala desa untuk mendengar masukannya, lalu menyusun jadwal dan cara sosialisasi bersama perangkat desa.",
      "Tetap menjalankan program sesuai jadwal sambil memperbanyak pengumuman melalui kader posyandu.",
      "Memindahkan kegiatan ke desa lain yang lebih mendukung supaya target cakupan tetap tercapai."
    ],
    w: [2, 4, 5, 3, 1],
    exp: "Mengukur kemampuan merangkul pemangku kepentingan. Mendengarkan kepala desa dan merencanakan bersama memulihkan hubungan sekaligus menaikkan peluang keberhasilan program; memindahkan kegiatan mengorbankan hak kesehatan warga desa itu."
  },
  {
    id: "tkp-jej-103", sub: "TKP", topic: "jejaring",
    q: "Anda ingin membentuk forum berbagi praktik baik antarpengelola arsip dari beberapa dinas. Sebagian calon anggota ragu karena forum serupa dahulu hanya ramai di awal. Yang Anda lakukan …",
    opts: [
      "Membuat grup percakapan dan mempersilakan siapa saja yang berminat untuk bergabung kapan pun mereka sempat.",
      "Mengurungkan niat karena tanpa dukungan penuh forum seperti itu hanya akan membuang waktu.",
      "Menunggu arahan resmi pimpinan sehingga keikutsertaan para pengelola arsip menjadi kewajiban.",
      "Memulai dari pertemuan singkat bertopik paling dibutuhkan, lalu menyepakati jadwal dan pengelola secara bergilir.",
      "Menyusun rencana kegiatan forum selama setahun dan mengedarkannya kepada para calon anggota untuk dimintai tanggapan."
    ],
    w: [3, 1, 2, 5, 4],
    exp: "Mengukur inisiatif membangun jejaring yang berkelanjutan. Memulai dari kebutuhan nyata dan membagi peran pengelolaan membuat forum bermanfaat dan dimiliki bersama; mengurungkan niat menghilangkan peluang saling belajar antardinas."
  },
  {
    id: "tkp-jej-104", sub: "TKP", topic: "jejaring",
    q: "Saat penanganan bencana, sebuah organisasi relawan mendirikan dapur umum sendiri tanpa berkoordinasi dengan posko BPBD tempat Anda bertugas, sehingga bantuan menumpuk di satu titik. Yang Anda lakukan …",
    opts: [
      "Meminta mereka menghentikan kegiatan sampai memperoleh izin tertulis dari posko induk.",
      "Membiarkan mereka bekerja karena niatnya baik, sementara posko Anda menyesuaikan titik layanannya sendiri.",
      "Melaporkan kehadiran mereka kepada komandan posko dan menunggu keputusan selanjutnya.",
      "Mendatangi koordinator mereka untuk menyampaikan peta kebutuhan dan menyarankan titik layanan yang masih kosong.",
      "Mengajak koordinator mereka ikut rapat harian posko dan berbagi data agar wilayah layanan dapat dibagi bersama."
    ],
    w: [1, 3, 2, 4, 5],
    exp: "Mengukur kemampuan berkolaborasi dengan pihak luar. Melibatkan relawan dalam rapat posko dan berbagi data membuat bantuan merata dan hubungan terjaga; menghentikan kegiatan mereka menyia-nyiakan sumber daya yang dibutuhkan korban."
  },
  {
    id: "tkp-jej-105", sub: "TKP", topic: "jejaring",
    q: "Teman lama Anda yang kini bekerja di perusahaan rekanan menanyakan rincian anggaran sebuah pengadaan yang belum diumumkan. Ia berkata hanya ingin “bersiap-siap”. Sikap Anda adalah …",
    opts: [
      "Menolak dengan ramah dan menunjukkan kanal pengumuman resmi yang dapat ia pantau.",
      "Mengalihkan pembicaraan ke topik lain supaya hubungan pertemanan yang sudah lama terjalin tidak menjadi canggung.",
      "Memberi gambaran kisaran angkanya saja karena tidak menyebutkan nilai yang persis.",
      "Menyampaikan bahwa Anda tidak dapat membahas pekerjaan itu dan memintanya menunggu pengumuman.",
      "Mengatakan bahwa Anda tidak mengetahui rinciannya walaupun sebenarnya Anda ikut menyusunnya."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur kemampuan menjaga hubungan tanpa mengorbankan aturan. Menolak dengan ramah sambil menunjukkan kanal resmi menjaga pertemanan dan kesetaraan informasi bagi semua penyedia; memberi kisaran angka tetap merupakan pembocoran informasi pengadaan."
  },
  {
    id: "tkp-jej-106", sub: "TKP", topic: "jejaring",
    q: "Anda ditugaskan mencarikan tempat praktik kerja bagi siswa SMK. Beberapa perusahaan menolak karena pengalaman buruk dengan siswa magang tahun lalu. Yang Anda lakukan …",
    opts: [
      "Meminta pimpinan dinas mengirim surat imbauan agar perusahaan-perusahaan itu bersedia kembali menerima siswa.",
      "Menemui perusahaan itu untuk mendengar keluhannya, lalu menawarkan pembekalan siswa dan guru pendamping.",
      "Mencari perusahaan lain yang belum pernah bekerja sama sehingga tidak memiliki pengalaman buruk.",
      "Mengirimkan profil siswa terbaik tahun ini agar perusahaan yakin mutu peserta magang sudah berbeda.",
      "Melaporkan bahwa dunia usaha tidak mendukung sehingga praktik kerja cukup dilakukan di sekolah."
    ],
    w: [2, 5, 3, 4, 1],
    exp: "Mengukur kemampuan memulihkan kepercayaan mitra. Mendengarkan keluhan dan menawarkan perbaikan konkret menjawab sumber penolakan; menyimpulkan dunia usaha tidak mendukung menutup peluang kerja sama dan merugikan siswa."
  },
  {
    id: "tkp-jej-107", sub: "TKP", topic: "jejaring",
    q: "Anda baru bergabung di unit perencanaan. Seorang pegawai senior yang paling menguasai proses penganggaran enggan menjelaskan karena merasa pegawai baru biasanya cepat pindah. Yang Anda lakukan …",
    opts: [
      "Menyampaikan kepada rekan lain bahwa senior tersebut tidak mau bekerja sama dengan pegawai baru.",
      "Mempelajari proses penganggaran dari dokumen tahun-tahun sebelumnya tanpa perlu merepotkan senior tersebut lagi.",
      "Membantu pekerjaannya, bertanya secara spesifik, dan mencatat penjelasannya sebagai panduan bagi unit.",
      "Meminta waktu khusus kepadanya untuk belajar dan menyiapkan daftar pertanyaan sebelumnya.",
      "Meminta atasan menugaskan senior tersebut secara resmi untuk membimbing Anda."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur kemampuan membangun hubungan kerja dengan rekan senior. Menunjukkan kesungguhan lewat bantuan nyata dan mendokumentasikan ilmunya menumbuhkan kepercayaan serta memberi manfaat bagi unit; membicarakannya di belakang merusak hubungan sejak awal."
  },
  {
    id: "tkp-jej-108", sub: "TKP", topic: "jejaring",
    q: "Dalam rapat dengan bupati, angka kemiskinan yang dipaparkan dinas Anda berbeda dengan angka dari instansi statistik. Perwakilan instansi itu menyindir bahwa data Anda tidak valid. Sikap Anda adalah …",
    opts: [
      "Diam saja selama rapat agar perbedaan itu tidak berkembang menjadi perdebatan di depan pimpinan daerah.",
      "Membalas bahwa metode instansi merekalah yang tidak sesuai dengan kondisi lapangan di daerah.",
      "Menjelaskan sumber data dinas Anda seperlunya dan menyerahkan penilaiannya kepada pimpinan rapat.",
      "Menjelaskan perbedaan metodenya dengan tenang, lalu mengusulkan pertemuan teknis untuk menyelaraskan data.",
      "Mengakui adanya perbedaan angka dan berjanji mengirim penjelasan tertulis kepada seluruh peserta rapat setelahnya."
    ],
    w: [2, 1, 3, 5, 4],
    exp: "Mengukur kedewasaan menghadapi perbedaan dengan instansi lain. Menjelaskan dengan tenang lalu mengajak penyelarasan teknis mengubah gesekan menjadi kerja sama; membalas sindiran merusak hubungan antarlembaga dan tidak menyelesaikan perbedaan data."
  },
  {
    id: "tkp-jej-109", sub: "TKP", topic: "jejaring",
    q: "Anda staf kelurahan yang memerlukan data warga dari para ketua RW. Seorang ketua RW menahan datanya karena sedang berselisih dengan lurah soal pembagian dana kegiatan. Yang Anda lakukan …",
    opts: [
      "Mengumpulkan data dari RW lain lebih dulu sambil menunggu perselisihan itu mereda dengan sendirinya.",
      "Meminta lurah menegur ketua RW tersebut supaya segera menyerahkan data yang diminta.",
      "Mengisi data RW itu dengan angka tahun lalu supaya rekapitulasi kelurahan tetap lengkap.",
      "Menemui ketua RW itu, menjelaskan manfaat data bagi warganya, dan memintanya memisahkan urusan data dari perselisihan.",
      "Mendengarkan keberatannya, menyampaikannya kepada lurah agar dibahas terbuka, dan menjelaskan manfaat data bagi warga."
    ],
    w: [3, 2, 1, 4, 5],
    exp: "Mengukur kemampuan menjembatani pihak yang berselisih. Mendengarkan keberatan, membawa persoalannya ke pembahasan terbuka, dan menegaskan manfaat data menyelesaikan hambatan beserta sebabnya; memakai angka lama menghasilkan data yang tidak sah."
  },
  {
    id: "tkp-jej-110", sub: "TKP", topic: "jejaring",
    q: "Melalui kenalan di kementerian, Anda lebih dulu mengetahui akan ada perubahan format laporan yang berlaku bulan depan. Dinas-dinas lain di daerah Anda tampaknya belum mendengar kabar itu. Yang Anda lakukan …",
    opts: [
      "Memastikan kebenarannya ke sumber resmi, lalu membagikannya kepada pengelola laporan dinas lain.",
      "Meneruskan kabar itu ke grup pengelola laporan antardinas dengan catatan bahwa informasinya belum resmi.",
      "Menyiapkan laporan dinas Anda sendiri lebih awal supaya unit Anda tampak paling siap.",
      "Menunggu surat edaran resmi terbit karena menyebarkan kabar bukan bagian dari tugas Anda.",
      "Menyimpan informasi itu sebagai keunggulan dinas Anda dalam penilaian kepatuhan pelaporan."
    ],
    w: [5, 4, 2, 3, 1],
    exp: "Mengukur kesediaan berbagi informasi yang bermanfaat bagi jejaring. Memverifikasi lalu membagikannya membantu semua dinas bersiap dengan informasi yang benar; menyimpannya demi keunggulan sendiri mengkhianati semangat kerja sama antarinstansi."
  },
  {
    id: "tkp-jej-111", sub: "TKP", topic: "jejaring",
    q: "Universitas mitra terlambat sebulan menyerahkan hasil kajian yang dibutuhkan dinas Anda untuk menyusun program. Ketua penelitinya sulit dihubungi, padahal hubungan kedua lembaga selama ini baik. Yang Anda lakukan …",
    opts: [
      "Mengirim pengingat tertulis sesuai isi perjanjian kerja sama dan menunggu tanggapan resmi dari pihak kampus mitra.",
      "Menghubungi anggota tim penelitinya untuk mengetahui kendala, lalu menyepakati tenggat baru dan hasil sementara.",
      "Menyampaikan kepada atasan bahwa keterlambatan program disebabkan oleh pihak kampus.",
      "Mengusulkan pemutusan kerja sama karena mitra terbukti tidak mampu menepati jadwal.",
      "Mendatangi kampus untuk meminta kepastian tanggal penyerahan hasil kajian tersebut."
    ],
    w: [3, 5, 2, 1, 4],
    exp: "Mengukur kemampuan menjaga kemitraan saat ada hambatan. Mencari tahu kendalanya dan menyepakati tenggat baru beserta hasil sementara menyelamatkan program tanpa merusak hubungan; langsung mengusulkan pemutusan kerja sama mengorbankan kemitraan yang sudah terbangun."
  },
  {
    id: "tkp-jej-112", sub: "TKP", topic: "jejaring",
    q: "Unit lain meminjam satu-satunya proyektor unit Anda untuk acara mendadak dengan tamu penting. Unit Anda sendiri akan memakainya dua jam kemudian. Sikap Anda adalah …",
    opts: [
      "Meminjamkannya dengan pesan agar dikembalikan tepat waktu, lalu melanjutkan pekerjaan Anda.",
      "Menyarankan mereka meminjam ke bagian umum karena unit Anda juga akan memakainya hari itu.",
      "Meminjamkannya dengan kesepakatan jam kembali yang jelas dan menyiapkan cadangan.",
      "Menolak permintaan itu karena kebutuhan unit sendiri harus selalu didahulukan.",
      "Meminjamkannya dan menawarkan diri membantu memasangnya supaya acara mereka cepat dimulai."
    ],
    w: [3, 2, 5, 1, 4],
    exp: "Mengukur kesediaan saling mendukung antarunit dengan perhitungan matang. Meminjamkan dengan kesepakatan waktu dan menyiapkan cadangan membantu unit lain tanpa membahayakan kebutuhan sendiri; menolak mentah-mentah mengabaikan semangat kerja sama."
  },
  {
    id: "tkp-jej-113", sub: "TKP", topic: "jejaring",
    q: "Setelah dimutasi, Anda masih sering dihubungi mitra dari instansi lain yang menanyakan urusan di unit lama Anda. Pengganti Anda di unit lama belum mereka kenal. Yang Anda lakukan …",
    opts: [
      "Menjawab seperlunya berdasarkan ingatan Anda supaya mitra tidak merasa diabaikan.",
      "Tidak menanggapi pesan mereka karena urusan itu bukan lagi tanggung jawab Anda.",
      "Memberikan nomor kontak pengganti Anda dan meminta mitra menghubunginya secara langsung.",
      "Memperkenalkan pengganti Anda kepada para mitra dan menyerahkan catatan riwayat kerja samanya.",
      "Meneruskan setiap pertanyaan mitra kepada pengganti Anda, lalu menyampaikan kembali jawabannya kepada mitra."
    ],
    w: [2, 1, 4, 5, 3],
    exp: "Mengukur tanggung jawab menjaga kesinambungan jejaring. Memperkenalkan pengganti dan menyerahkan riwayat kerja sama memastikan hubungan dengan mitra tetap berjalan; tidak menanggapi membuat mitra kehilangan saluran dan merugikan instansi."
  },
  {
    id: "tkp-jej-114", sub: "TKP", topic: "jejaring",
    q: "Dalam tim penyusun pedoman lintas instansi, seorang anggota dari instansi lain mengubah bagian yang sudah disepakati tanpa memberi tahu tim. Perubahan itu baru Anda ketahui menjelang tenggat. Sikap Anda adalah …",
    opts: [
      "Mengembalikan naskah ke versi semula secara diam-diam supaya sesuai dengan kesepakatan rapat.",
      "Membiarkan perubahan itu karena tenggat sudah dekat dan perdebatan hanya akan memperlambat pekerjaan.",
      "Menyampaikan perubahan itu kepada ketua tim supaya ketua yang memutuskan versi mana yang dipakai.",
      "Menanyakan alasannya secara langsung, lalu meminta ia menyampaikan perubahan itu kepada seluruh anggota tim.",
      "Menanyakan alasannya, lalu mengusulkan pembahasan singkat tim dan cara mencatat perubahan naskah."
    ],
    w: [1, 2, 3, 4, 5],
    exp: "Mengukur keterbukaan dan penyelesaian masalah dalam tim lintas instansi. Mengklarifikasi, membahasnya bersama, dan menyepakati cara mencatat perubahan menyelesaikan kasus ini dan mencegah yang berikutnya; mengubah balik secara diam-diam mengulang kesalahan yang sama."
  },
  {
    id: "tkp-jej-115", sub: "TKP", topic: "jejaring",
    q: "Anda bertugas di sekolah daerah terpencil yang belum memiliki akses internet. Di dekat sekolah ada kantor perusahaan perkebunan yang memiliki jaringan memadai. Yang Anda lakukan …",
    opts: [
      "Bersama kepala sekolah mengajukan kerja sama resmi kepada perusahaan dengan melibatkan dinas pendidikan.",
      "Meminta izin secara pribadi kepada karyawan perusahaan agar Anda dapat menumpang jaringan saat diperlukan.",
      "Menemui pimpinan perusahaan untuk menjelaskan kebutuhan sekolah dan menanyakan kemungkinan bantuan.",
      "Mengusulkan pengadaan internet dalam anggaran sekolah tahun depan dan menunggu hasilnya.",
      "Menerima keadaan karena keterbatasan seperti itu sudah lazim di daerah penugasan terpencil."
    ],
    w: [5, 3, 4, 2, 1],
    exp: "Mengukur inisiatif membangun kemitraan untuk mengatasi keterbatasan. Mengajukan kerja sama resmi bersama pimpinan sekolah dan dinas menghasilkan solusi yang sah dan berkelanjutan bagi seluruh warga sekolah; pasrah pada keadaan menutup peluang yang ada di depan mata."
  },
  {
    id: "tkp-jej-116", sub: "TKP", topic: "jejaring",
    q: "Narahubung baru dari instansi mitra meminta semua komunikasi dilakukan lewat surat resmi, padahal sebelumnya koordinasi berjalan cepat melalui pesan singkat. Pekerjaan bersama mulai melambat. Yang Anda lakukan …",
    opts: [
      "Tetap mengirim pesan singkat seperti biasa dan berharap ia lama-lama menyesuaikan diri.",
      "Mengajaknya bertemu untuk memahami alasannya, lalu menyepakati hal yang perlu surat dan yang cukup lewat pesan.",
      "Mengikuti permintaannya sambil menyiapkan templat surat supaya proses di pihak Anda tetap cepat.",
      "Meminta atasan mengusulkan kepada instansi mitra agar narahubungnya diganti.",
      "Mengikuti sepenuhnya cara kerja yang ia minta walaupun pekerjaan menjadi lebih lambat."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur kemampuan menyesuaikan diri dengan gaya kerja mitra. Memahami alasannya lalu menyepakati pembagian jalur komunikasi menjaga kecepatan sekaligus hubungan baik; meminta narahubung diganti merusak kepercayaan antarinstansi."
  },

  /* ── SOSIAL BUDAYA ── */
  {
    id: "tkp-sos-101", sub: "TKP", topic: "sosbud",
    q: "Anda bidan di puskesmas daerah terpencil. Sebagian besar ibu hamil masih memilih melahirkan dengan bantuan dukun bayi yang sangat dihormati warga, sehingga beberapa kasus terlambat dirujuk. Yang Anda lakukan …",
    opts: [
      "Menyampaikan kepada para ibu hamil bahwa persalinan di luar fasilitas kesehatan berbahaya dan sebaiknya tidak dilakukan lagi.",
      "Rutin mengunjungi para ibu hamil ke rumah untuk memeriksa kandungan sambil mengenalkan layanan persalinan di puskesmas.",
      "Menemui para dukun bayi untuk mengajak bermitra: mereka tetap mendampingi, persalinan ditolong di puskesmas.",
      "Menjalankan layanan seperti biasa dan menerima siapa pun yang datang karena pilihan tempat melahirkan adalah hak tiap keluarga.",
      "Meminta kepala desa melarang dukun bayi menolong persalinan supaya semua ibu hamil beralih ke puskesmas."
    ],
    w: [2, 4, 5, 3, 1],
    exp: "Mengukur kemampuan bekerja efektif dalam masyarakat dengan tradisi berbeda. Bermitra dengan dukun bayi menghormati peran mereka sekaligus menjamin persalinan yang aman; meminta larangan lewat kepala desa menyinggung adat dan memicu penolakan warga."
  },
  {
    id: "tkp-sos-102", sub: "TKP", topic: "sosbud",
    q: "Rapat mingguan di unit Anda sering berlangsung dalam bahasa daerah. Seorang pegawai baru dari pulau lain tampak sulit mengikuti dan jarang berpendapat, padahal ia memegang bagian penting dalam pekerjaan tim. Sikap Anda adalah …",
    opts: [
      "Menerjemahkan pokok-pokok pembicaraan kepadanya setelah rapat selesai supaya ia tidak tertinggal informasi penting.",
      "Menyarankannya segera mempelajari bahasa daerah setempat karena begitulah kebiasaan berkomunikasi di unit Anda.",
      "Mulai berbicara dalam bahasa Indonesia setiap kali Anda mendapat giliran supaya ia dapat mengikuti bagian tersebut.",
      "Mengusulkan agar rapat memakai bahasa Indonesia, lalu mengajaknya mengenal istilah setempat di luar rapat.",
      "Membiarkannya menyesuaikan diri sendiri karena setiap pegawai baru pada waktunya akan terbiasa dengan lingkungan."
    ],
    w: [3, 2, 4, 5, 1],
    exp: "Mengukur kepekaan terhadap keberagaman di lingkungan kerja. Mengusulkan bahasa Indonesia dalam rapat sambil membantunya mengenal istilah setempat membuat semua anggota dapat berperan tanpa meniadakan budaya lokal; membiarkannya menyesuaikan diri sendiri mengabaikan hambatan yang nyata."
  },
  {
    id: "tkp-sos-103", sub: "TKP", topic: "sosbud",
    q: "Anda guru di sekolah dasar daerah 3T. Sebagian besar murid kelas awal hanya menguasai bahasa ibu mereka sehingga kesulitan memahami buku pelajaran berbahasa Indonesia. Yang Anda lakukan …",
    opts: [
      "Tetap mengajar sepenuhnya dalam bahasa Indonesia supaya para murid terbiasa mendengar dan lama-lama memahaminya.",
      "Meminta guru setempat menerjemahkan penjelasan Anda setiap kali para murid terlihat tidak mengerti.",
      "Menurunkan target pembelajaran kelas itu karena kemampuan bahasa murid memang belum memadai.",
      "Mempelajari kosakata dasar bahasa setempat dan memakainya untuk menjelaskan bagian yang sulit dipahami murid.",
      "Mempelajari bahasa setempat dan bersama guru lokal menyusun bahan ajar dwibahasa sebagai jembatan."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur kemauan beradaptasi dengan kondisi sosial budaya tempat tugas. Mempelajari bahasa setempat dan menyusun bahan ajar dwibahasa bersama guru lokal menjembatani murid menuju bahasa Indonesia tanpa meninggalkan mereka; menurunkan target merugikan hak belajar murid."
  },
  {
    id: "tkp-sos-104", sub: "TKP", topic: "sosbud",
    q: "Anda mendampingi musyawarah perencanaan di sebuah desa. Menurut kebiasaan setempat hanya para tetua laki-laki yang berbicara, sedangkan kelompok perempuan dan pemuda yang hadir diam saja walaupun usulan menyangkut kebutuhan mereka. Yang Anda lakukan …",
    opts: [
      "Meminta izin para tetua untuk menggelar sesi kelompok kecil bagi perempuan dan pemuda, lalu membawa hasilnya ke forum besar.",
      "Menemui kelompok perempuan dan pemuda seusai musyawarah untuk mencatat usulan mereka sebagai lampiran berita acara.",
      "Mengikuti jalannya musyawarah apa adanya karena tata cara berbicara merupakan adat yang harus dihormati pendatang.",
      "Menunjuk langsung beberapa perempuan dan pemuda untuk berbicara di forum walaupun para tetua belum mempersilakan.",
      "Menegur forum bahwa musyawarah yang tidak memberi kesempatan kepada semua kelompok tidak sah menurut aturan."
    ],
    w: [5, 4, 3, 2, 1],
    exp: "Mengukur kemampuan menghormati adat sambil memastikan semua kelompok terlibat. Meminta izin tetua untuk sesi kelompok kecil membuka ruang bersuara tanpa melanggar tata krama setempat; menegur forum di depan umum mempermalukan tetua dan menutup kerja sama."
  },
  {
    id: "tkp-sos-105", sub: "TKP", topic: "sosbud",
    q: "Dinas sosial menugaskan Anda menyalurkan bantuan di sebuah kampung adat. Ketua adat meminta bantuan diserahkan kepadanya untuk dibagi rata per marga, padahal daftar penerima ditetapkan berdasarkan kondisi ekonomi tiap keluarga. Sikap Anda adalah …",
    opts: [
      "Menyerahkan seluruh bantuan kepada ketua adat karena beliaulah yang paling memahami keadaan warganya.",
      "Menjelaskan dasar penetapan penerima, lalu mengajak ketua adat menyaksikan penyerahan kepada keluarga terdaftar.",
      "Menunda penyaluran dan melaporkan permintaan ketua adat itu kepada pimpinan untuk meminta petunjuk lebih lanjut.",
      "Membagikan bantuan langsung ke rumah keluarga terdaftar tanpa melibatkan ketua adat supaya tidak timbul perdebatan.",
      "Menjelaskan aturan penyaluran kepada ketua adat dengan santun, lalu membagikan bantuan sesuai daftar yang berlaku."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur kemampuan menyelaraskan aturan dengan kearifan lokal. Menjelaskan dasar penetapan dan melibatkan ketua adat sebagai saksi menjaga ketepatan sasaran sekaligus kehormatan pemimpin adat; menyerahkan seluruh bantuan kepadanya melepaskan tanggung jawab atas ketepatan sasaran."
  },
  {
    id: "tkp-sos-106", sub: "TKP", topic: "sosbud",
    q: "Di posko pengungsian yang Anda kelola, warga dari dua dusun yang sudah lama berseteru terpaksa menempati satu gedung. Mulai muncul saling sindir soal giliran kamar mandi dan pembagian tikar. Yang Anda lakukan …",
    opts: [
      "Menambah petugas jaga di sekitar gedung supaya setiap keributan dapat segera dilerai sebelum membesar.",
      "Memisahkan kedua kelompok ke sisi gedung yang berbeda dan membuat jadwal fasilitas sendiri-sendiri.",
      "Mengajak tokoh kedua dusun menyepakati aturan bersama dan membentuk regu piket campuran untuk mengurus fasilitas.",
      "Mengingatkan lewat pengeras suara bahwa siapa pun yang membuat keributan akan dikeluarkan dari posko.",
      "Membiarkan mereka menyelesaikannya sendiri karena perseteruan itu sudah ada jauh sebelum bencana."
    ],
    w: [3, 4, 5, 2, 1],
    exp: "Mengukur kemampuan mengelola perbedaan dalam situasi darurat. Melibatkan tokoh kedua dusun menyusun aturan dan piket campuran meredakan ketegangan sekaligus membangun kerja sama; membiarkan mereka menyelesaikannya sendiri berisiko memicu bentrokan di pengungsian."
  },
  {
    id: "tkp-sos-107", sub: "TKP", topic: "sosbud",
    q: "Anda petugas pendataan yang harus mewawancarai setiap rumah tangga di sebuah kampung. Menurut adat setempat, ibu rumah tangga tidak pantas menerima tamu yang bukan kerabat ketika suaminya tidak di rumah, sedangkan pada siang hari para suami bekerja di ladang. Yang Anda lakukan …",
    opts: [
      "Mewawancarai dari halaman rumah saja dengan suara yang cukup keras supaya tidak dianggap melanggar adat.",
      "Menjelaskan bahwa Anda petugas resmi bersurat tugas sehingga wawancara semestinya tetap dapat dilakukan.",
      "Menitipkan kuesioner kepada tetangga atau ketua RT supaya diisi sendiri oleh keluarga yang bersangkutan.",
      "Meminta saran kepala kampung, lalu datang sore hari atau bersama kader perempuan setempat.",
      "Mengatur ulang jadwal kunjungan ke waktu sore hari ketika para suami sudah pulang dari ladang."
    ],
    w: [3, 1, 2, 5, 4],
    exp: "Mengukur kemampuan menyesuaikan cara kerja dengan norma setempat. Meminta saran kepala kampung dan menyesuaikan waktu atau pendamping menghormati adat tanpa mengorbankan mutu data; bersikeras dengan surat tugas menyinggung warga dan menyulitkan pendataan berikutnya."
  },
  {
    id: "tkp-sos-108", sub: "TKP", topic: "sosbud",
    q: "Tim kerja Anda tersebar di tiga zona waktu. Rapat daring selalu dijadwalkan sore menurut waktu Jakarta sehingga rekan di Papua harus mengikutinya menjelang malam, dan belakangan mereka makin jarang bersuara. Sikap Anda adalah …",
    opts: [
      "Menganggapnya wajar karena sebagian besar anggota tim dan pimpinan memang berkantor di Jakarta.",
      "Mengirimkan rekaman dan notula rapat kepada rekan di Papua supaya mereka boleh tidak hadir bila terlalu malam.",
      "Menunggu rekan di Papua menyampaikan sendiri keberatannya kepada ketua tim sebelum mengusulkan perubahan.",
      "Mengusulkan kepada ketua tim agar rapat dipindah ke pagi hari waktu Jakarta yang masih jam kerja bagi semua.",
      "Mengusulkan jadwal yang berada dalam jam kerja semua zona setelah menanyakan pendapat rekan di Papua."
    ],
    w: [1, 3, 2, 4, 5],
    exp: "Mengukur kepekaan terhadap keadaan rekan di wilayah berbeda. Menanyakan pendapat mereka lalu mengusulkan jadwal yang adil bagi semua zona menunjukkan penghargaan yang setara; menganggapnya wajar membuat sebagian anggota tim terus dirugikan."
  },
  {
    id: "tkp-sos-109", sub: "TKP", topic: "sosbud",
    q: "Anda menjadwalkan penyuluhan di sebuah desa dan undangan sudah disebar. Dua hari sebelum acara, Anda baru mengetahui bahwa tanggal itu bertepatan dengan hari adat ketika warga pantang bekerja dan bepergian. Yang Anda lakukan …",
    opts: [
      "Menghubungi kepala desa untuk meminta maaf, lalu bersama tokoh adat memilih tanggal pengganti.",
      "Tetap datang pada tanggal semula dan melayani warga yang bersedia hadir supaya jadwal dinas tidak berantakan.",
      "Memundurkan acara satu hari dan mengabarkan perubahan itu kepada kepala desa melalui pesan singkat.",
      "Menanyakan kepada atasan apakah kegiatan perlu dijadwalkan ulang, lalu menunggu keputusannya.",
      "Meminta kepala desa mewajibkan warga hadir karena penyuluhan ini penting dan anggarannya sudah disiapkan."
    ],
    w: [5, 2, 4, 3, 1],
    exp: "Mengukur penghargaan terhadap adat masyarakat yang dilayani. Meminta maaf dan menentukan tanggal pengganti bersama tokoh adat menghormati kebiasaan warga sekaligus menjaga keberhasilan acara; memaksa warga hadir pada hari pantang merusak hubungan dengan desa."
  },
  {
    id: "tkp-sos-110", sub: "TKP", topic: "sosbud",
    q: "Anda staf dinas perhubungan yang menata pangkalan angkutan di sebuah pasar. Pengemudi asli daerah menuntut pengemudi pendatang dilarang mangkal di sana, sedangkan kedua kelompok sama-sama memiliki izin yang sah. Sikap Anda adalah …",
    opts: [
      "Mengikuti tuntutan pengemudi asli daerah karena merekalah yang lebih dahulu mencari nafkah di tempat itu.",
      "Mempertemukan wakil kedua kelompok untuk menyepakati pembagian tempat dan giliran yang adil, lalu menuangkannya dalam aturan pangkalan.",
      "Menetapkan sendiri pembagian lokasi mangkal berdasarkan jumlah pengemudi, lalu mengumumkannya kepada kedua kelompok.",
      "Menegaskan bahwa semua pemegang izin berhak mangkal dan mempersilakan mereka mengatur sendiri di lapangan.",
      "Melaporkan tuntutan itu kepada pimpinan dan menunggu keputusan sebelum mengambil langkah apa pun."
    ],
    w: [1, 5, 4, 3, 2],
    exp: "Mengukur sikap adil terhadap kelompok yang berbeda asal. Mempertemukan kedua kelompok untuk menyepakati pembagian yang adil menyelesaikan sengketa tanpa membedakan asal daerah; memihak pengemudi asli daerah merupakan perlakuan diskriminatif terhadap pemegang izin yang sah."
  },
  {
    id: "tkp-sos-111", sub: "TKP", topic: "sosbud",
    q: "Anda menyusun pembagian tugas kunjungan lapangan. Seorang rekan pengguna kursi roda selama ini tidak pernah diikutkan karena dianggap akan kerepotan, padahal ia pernah menyampaikan keinginannya untuk terlibat. Yang Anda lakukan …",
    opts: [
      "Memberinya tugas pengolahan data di kantor yang sama pentingnya dengan pekerjaan rekan-rekan di lapangan.",
      "Mengikutkannya ke lokasi mana pun sesuai urutan giliran supaya ia diperlakukan sama seperti rekan lain.",
      "Menanyakan kebutuhannya, lalu menugaskannya ke lokasi yang dapat ia jangkau dengan dukungan yang sesuai.",
      "Menugaskannya ke lokasi yang menurut Anda paling mudah dijangkau tanpa perlu membicarakannya lebih dahulu.",
      "Mempertahankan pembagian seperti biasanya karena begitulah kebiasaan yang selama ini berjalan tanpa keluhan."
    ],
    w: [3, 2, 5, 4, 1],
    exp: "Mengukur sikap inklusif terhadap rekan penyandang disabilitas. Menanyakan kebutuhannya lalu menyiapkan penugasan dan dukungan yang sesuai memberi kesempatan setara tanpa mengabaikan keselamatan; mempertahankan kebiasaan lama terus menutup peluangnya berkontribusi."
  },
  {
    id: "tkp-sos-112", sub: "TKP", topic: "sosbud",
    q: "Seorang pemohon dari komunitas adat pedalaman datang ke loket Anda. Ia hanya memiliki nama tunggal, tidak mengetahui tanggal lahirnya secara pasti, dan beberapa pengunjung lain mulai menertawakan jawabannya. Sikap Anda adalah …",
    opts: [
      "Mengisikan sendiri data yang kosong dengan perkiraan supaya formulirnya cepat selesai dan antrean tidak tertahan.",
      "Memintanya pulang dan kembali lagi setelah memperoleh surat keterangan lengkap dari kepala kampungnya.",
      "Melayaninya sesuai urutan dan mencatat data seadanya, lalu menyerahkan kekurangannya kepada petugas verifikasi.",
      "Melayaninya dengan sabar di meja terpisah, menjaga martabatnya, dan menempuh prosedur resmi bagi warga tanpa dokumen dasar.",
      "Menegur pengunjung yang menertawakannya, lalu melanjutkan wawancara dengan bahasa yang lebih sederhana."
    ],
    w: [1, 2, 3, 5, 4],
    exp: "Mengukur penghargaan terhadap warga dari latar budaya berbeda. Melayani dengan sabar, menjaga martabatnya, dan menempuh prosedur resmi bagi warga tanpa dokumen dasar memenuhi haknya secara sah; mengarang isian data membuat dokumen kependudukan cacat."
  },
  {
    id: "tkp-sos-113", sub: "TKP", topic: "sosbud",
    q: "Perpustakaan daerah tempat Anda bekerja akan menggelar pekan budaya. Panitia berencana hanya menampilkan budaya suku terbesar di daerah itu, sementara paguyuban warga pendatang menanyakan apakah mereka boleh ikut serta. Yang Anda lakukan …",
    opts: [
      "Menyampaikan kepada paguyuban bahwa tema tahun ini sudah ditetapkan dan mereka dapat mengusulkan untuk tahun depan.",
      "Menyarankan paguyuban menggelar acara sendiri di tempat lain supaya tema pekan budaya tetap terjaga.",
      "Mengizinkan paguyuban hadir sebagai tamu undangan dan memperkenalkan mereka pada saat pembukaan acara.",
      "Mengusulkan kepada panitia agar tersedia satu stan bagi paguyuban pendatang di samping acara utama.",
      "Mengusulkan tema keberagaman daerah dan mengajak paguyuban ikut menyusun acaranya bersama panitia."
    ],
    w: [2, 1, 3, 4, 5],
    exp: "Mengukur komitmen merawat keberagaman di masyarakat. Mengusulkan tema keberagaman dan melibatkan paguyuban sejak perencanaan menjadikan semua kelompok bagian dari daerahnya; menyuruh mereka menggelar acara sendiri mempertegas sekat antarkelompok."
  },
  {
    id: "tkp-sos-114", sub: "TKP", topic: "sosbud",
    q: "Seorang rekan yang baru pindah dari daerah lain terbiasa menyampaikan pendapat secara lugas dan bersuara keras. Beberapa rekan lama merasa tersinggung dan mulai enggan bekerja satu tim dengannya. Sikap Anda adalah …",
    opts: [
      "Berbicara dengan kedua pihak agar saling memahami gaya masing-masing, lalu mengajak mereka bekerja bersama.",
      "Menasihati rekan baru itu supaya melembutkan cara bicaranya sesuai kebiasaan yang berlaku di kantor ini.",
      "Menjelaskan kepada rekan-rekan lama bahwa gaya bicara seperti itu lazim di daerah asalnya dan bukan tanda marah.",
      "Tidak ikut campur karena kecocokan antarpribadi akan terbentuk dengan sendirinya seiring berjalannya waktu.",
      "Mengusulkan kepada atasan agar rekan baru itu ditempatkan di tim lain yang lebih cocok dengan pembawaannya."
    ],
    w: [5, 3, 4, 2, 1],
    exp: "Mengukur kemampuan menjembatani perbedaan gaya komunikasi. Membantu kedua pihak saling memahami lalu mendekatkan mereka dalam pekerjaan menyelesaikan sumber gesekan; mengusulkan pemindahan rekan baru menghindari masalah dan memberi cap buruk kepadanya."
  },
  {
    id: "tkp-sos-115", sub: "TKP", topic: "sosbud",
    q: "Anda baru menempati rumah dinas di lingkungan yang kental adatnya. Tetangga menggelar rangkaian upacara adat hingga larut malam selama tiga hari, padahal Anda harus berangkat bertugas pagi-pagi. Sikap Anda adalah …",
    opts: [
      "Menutup jendela dan memakai penyumbat telinga supaya tetap dapat beristirahat tanpa perlu berurusan dengan acara itu.",
      "Menyempatkan hadir sebentar untuk berkenalan, lalu mengatur waktu istirahat selama acara berlangsung.",
      "Mendatangi tuan rumah untuk menyampaikan keberatan karena suara acara mengganggu waktu istirahat Anda.",
      "Mengucapkan selamat kepada tuan rumah dan memohon maaf karena tidak dapat mengikuti acara sampai selesai.",
      "Menginap di rumah kerabat selama tiga hari itu tanpa memberi tahu tetangga supaya pekerjaan tidak terganggu."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur kemampuan menyesuaikan diri di lingkungan baru. Hadir sebentar untuk berkenalan sambil mengatur waktu istirahat menghormati adat tetangga tanpa mengorbankan tugas; menyampaikan keberatan sebagai pendatang baru menunjukkan sikap tidak menghargai tradisi setempat."
  },
  {
    id: "tkp-sos-116", sub: "TKP", topic: "sosbud",
    q: "Anda staf kelurahan di kawasan kampus. Warga lama mengeluhkan para penghuni kos dari berbagai daerah yang dianggap tidak mengenal tata krama setempat, dan sebagian menuntut kos dibatasi hanya untuk orang sedaerah. Yang Anda lakukan …",
    opts: [
      "Meneruskan tuntutan warga itu kepada lurah sebagai bahan pertimbangan penyusunan aturan lingkungan.",
      "Mengedarkan tata tertib lingkungan kepada para pemilik kos untuk ditempel di setiap rumah kos.",
      "Memprakarsai pertemuan warga dan penghuni kos untuk menyepakati tata tertib serta kegiatan bersama.",
      "Menjelaskan kepada warga bahwa pembatasan berdasarkan asal daerah tidak dibenarkan, lalu menutup pembahasan.",
      "Mendukung pembatasan itu demi menjaga ketenteraman warga yang sudah lama tinggal di lingkungan tersebut."
    ],
    w: [2, 4, 5, 3, 1],
    exp: "Mengukur kemampuan merawat kerukunan di masyarakat majemuk. Mempertemukan warga dan penghuni kos untuk menyepakati tata tertib dan kegiatan bersama menjawab keluhan tanpa diskriminasi; mendukung pembatasan asal daerah melanggar prinsip perlakuan setara."
  },

  /* ── ADAPTASI TERHADAP PERKEMBANGAN TIK ── */
  {
    id: "tkp-tik-101", sub: "TKP", topic: "tik",
    q: "Puskesmas tempat Anda bekerja beralih ke rekam medis elektronik. Karena belum terbiasa, sebagian rekan tetap menulis di kertas lalu menyalinnya ke aplikasi pada sore hari, sehingga antrean pasien justru bertambah panjang. Yang Anda lakukan …",
    opts: [
      "Mengikuti cara rekan-rekan menulis di kertas lebih dulu supaya pelayanan Anda seragam dengan yang lain.",
      "Menyampaikan kepada kepala puskesmas bahwa aplikasi baru itu memperlambat layanan dan sebaiknya ditunda.",
      "Membiasakan diri mengisi langsung di aplikasi saat melayani tanpa mencampuri cara kerja rekan lain.",
      "Mempelajari fitur aplikasi sampai lancar, lalu mengajak rekan berlatih mengisi langsung saat melayani.",
      "Mengisi langsung di aplikasi dan membuat catatan ringkas langkah-langkahnya untuk ditempel di meja layanan."
    ],
    w: [2, 1, 3, 5, 4],
    exp: "Mengukur kesediaan beradaptasi dengan sistem digital baru. Menguasai aplikasi lalu mengajak rekan berlatih mengatasi sumber kelambatan dan mempercepat peralihan; mengusulkan penundaan hanya karena belum terbiasa menghambat perbaikan layanan."
  },
  {
    id: "tkp-tik-102", sub: "TKP", topic: "tik",
    q: "Atasan Anda akan bertugas ke luar kota selama sepekan. Supaya surat-surat tidak tertahan, ia meminta Anda menyimpan kata sandi tanda tangan elektroniknya dan menandatangani dokumen atas namanya bila diperlukan. Sikap Anda adalah …",
    opts: [
      "Menerima kata sandi itu dan memakainya hanya untuk dokumen yang isinya sudah disetujui atasan lewat pesan singkat.",
      "Menerima permintaan itu sepenuhnya karena merupakan perintah langsung atasan dan demi kelancaran pekerjaan.",
      "Menolak menyimpan kata sandi itu dan membiarkan surat-surat menunggu sampai atasan kembali bertugas.",
      "Menyampaikan bahwa kata sandi tidak boleh dibagikan dan menyarankan atasan menandatangani dari jarak jauh.",
      "Menjelaskan risikonya dengan santun, lalu mengusulkan pelaksana harian atau tanda tangan jarak jauh."
    ],
    w: [2, 1, 3, 4, 5],
    exp: "Mengukur pemahaman keamanan tanda tangan elektronik. Menjelaskan risikonya lalu menawarkan mekanisme resmi menjaga keabsahan dokumen tanpa menghambat pekerjaan; menandatangani atas nama atasan dengan kata sandinya melanggar ketentuan dan membuat dokumen dapat dipersoalkan."
  },
  {
    id: "tkp-tik-103", sub: "TKP", topic: "tik",
    q: "Supaya cepat, seorang rekan mengunggah berkas daftar penerima bantuan lengkap dengan NIK dan alamat ke grup percakapan yang juga beranggotakan relawan dari luar instansi. Sikap Anda adalah …",
    opts: [
      "Memintanya segera menarik berkas itu, membagikannya lewat kanal resmi berakses terbatas, dan melaporkan kejadiannya.",
      "Mengingatkan anggota grup agar tidak meneruskan berkas tersebut kepada siapa pun di luar keperluan kegiatan.",
      "Menghubungi rekan itu secara pribadi dan memintanya menghapus berkas tersebut dari grup percakapan.",
      "Mengunduh berkas itu untuk keperluan Anda sendiri karena data tersebut memang dibutuhkan dalam pekerjaan.",
      "Membiarkannya karena semua anggota grup terlibat dalam kegiatan penyaluran dan tujuannya mempercepat kerja."
    ],
    w: [5, 3, 4, 1, 2],
    exp: "Mengukur kepedulian terhadap pelindungan data pribadi warga. Menarik berkas dari grup dan memindahkannya ke kanal resmi berakses terbatas menghentikan paparan data sekaligus tetap memenuhi kebutuhan kerja; ikut mengunduhnya memperluas penyebaran data pribadi."
  },
  {
    id: "tkp-tik-104", sub: "TKP", topic: "tik",
    q: "Anda harus meringkas rancangan kebijakan setebal seratus halaman yang masih bersifat terbatas dalam waktu singkat. Seorang rekan menyarankan menempelkan seluruh naskah ke layanan AI gratis di internet agar cepat selesai. Sikap Anda adalah …",
    opts: [
      "Mengikuti saran itu tetapi menghapus riwayat percakapan setelah ringkasan selesai supaya naskah tidak tersimpan.",
      "Menanyakan ketentuan dan alat yang diizinkan instansi, lalu meringkas tanpa mengunggah naskah terbatas.",
      "Meringkas secara manual seperti biasa dan tidak memakai bantuan AI sama sekali demi keamanan naskah.",
      "Menempelkan seluruh naskah karena yang terpenting ringkasan selesai tepat waktu dan isinya akurat.",
      "Memakai AI hanya untuk bagian yang tidak memuat informasi terbatas, lalu meringkas sisanya sendiri."
    ],
    w: [2, 5, 3, 1, 4],
    exp: "Mengukur kecakapan memanfaatkan AI secara aman di tempat kerja. Memastikan ketentuan dan alat yang diizinkan sebelum memakai AI menjaga kerahasiaan naskah tanpa menolak teknologi; menempelkan seluruh naskah terbatas ke layanan publik membocorkan informasi instansi."
  },
  {
    id: "tkp-tik-105", sub: "TKP", topic: "tik",
    q: "Beberapa warga menunjukkan pesan berantai yang memakai nama dan logo instansi Anda. Pesan itu meminta penerima memasang sebuah aplikasi dari tautan tidak resmi untuk “memperbarui data bantuan”. Yang Anda lakukan …",
    opts: [
      "Memberi tahu warga yang bertanya bahwa pesan itu palsu dan meminta mereka tidak membuka tautannya.",
      "Menyarankan warga mencoba memasangnya di ponsel lain lebih dulu untuk memastikan aplikasinya berbahaya atau tidak.",
      "Memperingatkan warga, lalu melaporkannya ke tim keamanan informasi dan humas agar ada klarifikasi resmi.",
      "Memperingatkan warga yang datang dan menempelkan pengumuman tentang pesan palsu itu di papan informasi kantor.",
      "Menyampaikan bahwa Anda tidak mengetahui asal pesan itu dan meminta warga menanyakannya ke bagian lain."
    ],
    w: [3, 1, 5, 4, 2],
    exp: "Mengukur kewaspadaan terhadap penipuan digital yang mencatut instansi. Memperingatkan warga dan melaporkannya agar terbit klarifikasi resmi melindungi lebih banyak orang; menyarankan mencoba memasang aplikasi itu justru membahayakan data warga."
  },
  {
    id: "tkp-tik-106", sub: "TKP", topic: "tik",
    q: "Pada hari terakhir pembayaran pajak daerah, sistem pembayaran daring mengalami gangguan. Wajib pajak yang memadati kantor Anda khawatir dikenai denda karena dianggap terlambat. Yang Anda lakukan …",
    opts: [
      "Meminta wajib pajak menunggu di ruang tunggu sampai sistem pulih karena pembayaran hanya dapat dilakukan lewat sistem.",
      "Menyarankan wajib pajak pulang dan mencoba membayar sendiri melalui aplikasi pada malam hari.",
      "Meyakinkan wajib pajak bahwa denda pasti dihapus walaupun belum ada keputusan resmi dari pimpinan.",
      "Mencatat wajib pajak yang hadir sebagai bukti dan meminta pimpinan memutuskan perlakuan dendanya.",
      "Melaporkan gangguan ke pengelola sistem dan memberi tahu wajib pajak perkiraan waktu pemulihannya."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur ketanggapan saat layanan digital terganggu. Mencatat kehadiran wajib pajak dan mengupayakan keputusan resmi soal denda melindungi hak mereka secara sah; menjanjikan penghapusan denda tanpa dasar memberi informasi yang dapat menyesatkan."
  },
  {
    id: "tkp-tik-107", sub: "TKP", topic: "tik",
    q: "Pada hari kerja dari rumah, Anda mengakses aplikasi kepegawaian yang memuat data pribadi pegawai melalui laptop pribadi. Laptop itu juga dipakai anak Anda untuk belajar dan bermain gim. Yang Anda lakukan …",
    opts: [
      "Mengingatkan anak agar tidak membuka aplikasi kantor ketika ia sedang meminjam laptop tersebut.",
      "Bekerja seperti biasa karena laptop itu hanya dipakai oleh anggota keluarga sendiri di dalam rumah.",
      "Menyimpan kata sandi aplikasi di peramban supaya tidak perlu mengetik ulang setiap kali Anda bekerja.",
      "Selalu keluar dari aplikasi dan menutup peramban setiap kali selesai bekerja sebelum laptop dipakai anak.",
      "Membuat akun pengguna terpisah yang terkunci untuk bekerja dan tidak menyimpan data kantor di laptop."
    ],
    w: [3, 2, 1, 4, 5],
    exp: "Mengukur kesadaran keamanan informasi saat bekerja jarak jauh. Memisahkan akun kerja yang terkunci dan tidak menyimpan data kantor di perangkat pribadi menutup celah akses oleh orang lain; menyimpan kata sandi di peramban laptop bersama membuka data pegawai bagi siapa pun yang memakainya."
  },
  {
    id: "tkp-tik-108", sub: "TKP", topic: "tik",
    q: "Anda menjadi penyelenggara rapat daring yang membahas data terbatas. Di tengah rapat muncul peserta dengan nama yang tidak dikenal dan kameranya mati; rupanya tautan rapat sempat diteruskan ke grup lain. Yang Anda lakukan …",
    opts: [
      "Mengeluarkan peserta itu, mengunci ruang rapat, lalu melaporkan kejadiannya kepada pimpinan rapat untuk ditindaklanjuti.",
      "Menanyakan identitas peserta itu lewat kolom percakapan dan menunggu jawabannya sambil rapat berjalan.",
      "Melanjutkan rapat karena kemungkinan besar ia pegawai yang memakai akun pribadi atau perangkat milik orang lain.",
      "Mengeluarkan peserta itu dari ruang rapat, lalu melanjutkan pembahasan tanpa perlu menyampaikannya ke forum.",
      "Mengingatkan semua peserta agar tidak membagikan tautan rapat, lalu melanjutkan pembahasan seperti semula."
    ],
    w: [5, 3, 1, 4, 2],
    exp: "Mengukur ketanggapan menjaga keamanan rapat daring. Mengeluarkan peserta tak dikenal, mengunci ruang, dan melapor menghentikan paparan informasi sekaligus memungkinkan tindak lanjut; melanjutkan rapat begitu saja membiarkan data terbatas didengar pihak yang tidak berhak."
  },
  {
    id: "tkp-tik-109", sub: "TKP", topic: "tik",
    q: "Ketika mencoba aplikasi layanan baru di instansi Anda, Anda menemukan bahwa dengan mengganti angka pada alamat halaman, data pemohon lain ikut tampil. Aplikasi itu sudah dipakai masyarakat sejak pekan lalu. Yang Anda lakukan …",
    opts: [
      "Menceritakan temuan itu kepada rekan-rekan seruangan supaya mereka lebih berhati-hati saat memakai aplikasi tersebut.",
      "Segera melaporkannya secara tertulis kepada pengelola aplikasi dan atasan agar celah itu ditutup.",
      "Mencoba membuka lebih banyak data pemohon untuk memastikan seberapa luas celah itu sebelum melapor.",
      "Memberi tahu pengelola aplikasi secara lisan ketika kebetulan bertemu supaya celah itu dapat diperbaiki.",
      "Mencatat temuan itu untuk disampaikan pada rapat evaluasi aplikasi yang dijadwalkan bulan depan."
    ],
    w: [2, 5, 1, 4, 3],
    exp: "Mengukur tanggung jawab atas keamanan data masyarakat. Melapor segera secara tertulis kepada pengelola dan atasan mempercepat penutupan celah serta meninggalkan jejak yang jelas; membuka lebih banyak data pemohon berarti ikut mengakses data pribadi tanpa hak."
  },
  {
    id: "tkp-tik-110", sub: "TKP", topic: "tik",
    q: "Anda ditugaskan mengalihmediakan ribuan arsip kertas ke bentuk digital dalam sebulan. Agar target tercapai, seorang rekan mengusulkan memindai saja tanpa mengisi keterangan arsip, sehingga berkas nantinya sulit dicari. Sikap Anda adalah …",
    opts: [
      "Mengikuti usul itu karena yang dinilai pimpinan adalah jumlah arsip yang berhasil dipindai tepat waktu.",
      "Mengisi keterangan lengkap untuk setiap arsip walaupun target jumlah bulan ini akhirnya tidak tercapai.",
      "Mengusulkan keterangan minimum yang wajib diisi dan urutan prioritas arsip kepada atasan.",
      "Memindai semuanya lebih dulu dan berencana mengisi keterangannya nanti bila ada waktu luang.",
      "Tetap mengisi keterangan pokok pada bagian Anda sendiri dan membiarkan rekan bekerja dengan caranya."
    ],
    w: [1, 3, 5, 2, 4],
    exp: "Mengukur kemampuan menjaga mutu dalam alih media digital. Menyepakati keterangan minimum dan prioritas arsip menyeimbangkan target dengan manfaat arsip digital; memindai tanpa keterangan hanya memindahkan tumpukan kertas menjadi tumpukan berkas yang tak dapat dicari."
  },
  {
    id: "tkp-tik-111", sub: "TKP", topic: "tik",
    q: "Seusai pendataan lapangan, Anda menyadari tablet dinas yang berisi data responden tertinggal di kendaraan umum. Tablet itu terkunci dengan kata sandi, tetapi datanya belum seluruhnya terkirim ke server. Yang Anda lakukan …",
    opts: [
      "Melaporkan kehilangan itu kepada atasan pada akhir pekan bersamaan dengan laporan kemajuan pendataan.",
      "Mengulang wawancara responden yang datanya belum terkirim tanpa menyebutkan soal tablet yang hilang.",
      "Mencarinya sendiri selama beberapa hari lebih dahulu supaya tidak perlu membuat laporan kehilangan.",
      "Segera melapor agar perangkat dikunci dari jarak jauh, lalu mengganti kata sandi akun yang terhubung.",
      "Segera melapor kepada atasan dan menghubungi pengelola kendaraan umum itu untuk menanyakan tabletnya."
    ],
    w: [3, 1, 2, 5, 4],
    exp: "Mengukur tanggung jawab atas perangkat dan data digital. Melapor segera agar perangkat dikunci dan mengganti kata sandi mencegah data responden jatuh ke tangan orang lain; menutupi kehilangan dengan mengulang wawancara menyembunyikan insiden keamanan data."
  },
  {
    id: "tkp-tik-112", sub: "TKP", topic: "tik",
    q: "Untuk membuat bahan publikasi, seorang rekan memasang perangkat lunak desain bajakan di komputer kantor karena instansi belum menyediakan lisensinya. Ia menawarkan memasangkannya juga di komputer Anda. Sikap Anda adalah …",
    opts: [
      "Menerima tawarannya karena pekerjaan publikasi harus tetap berjalan dan kantor belum menyediakan pilihan lain.",
      "Menolak tawarannya dengan halus dan mengerjakan bahan publikasi dengan aplikasi yang sudah tersedia.",
      "Membiarkan ia memakainya sendiri asalkan perangkat lunak itu tidak dipasang di komputer Anda.",
      "Menolak, lalu menjelaskan kepadanya risiko hukum dan bahaya program jahat dari perangkat lunak bajakan.",
      "Menolak, menunjukkan aplikasi gratis yang sah sebagai pengganti, dan mengusulkan pengadaan lisensi."
    ],
    w: [1, 3, 2, 4, 5],
    exp: "Mengukur kepatuhan dan kecakapan memanfaatkan TIK secara sah. Menawarkan alternatif legal dan mengusulkan pengadaan lisensi menyelesaikan kebutuhan kerja tanpa melanggar hukum; ikut memakai perangkat lunak bajakan membahayakan jaringan kantor dan melanggar hak cipta."
  },
  {
    id: "tkp-tik-113", sub: "TKP", topic: "tik",
    q: "Anda admin media sosial instansi. Karena lupa berganti akun, Anda tanpa sengaja mengunggah foto liburan pribadi ke akun resmi, dan beberapa warganet sempat menanggapinya sebelum Anda menyadarinya. Yang Anda lakukan …",
    opts: [
      "Menghapus unggahan itu, melapor kepada atasan, lalu memisahkan perangkat untuk mengelola akun resmi.",
      "Menghapus unggahan itu secepatnya dan berharap tidak ada yang sempat menyimpan tangkapan layarnya.",
      "Menghapus unggahan itu dan segera memberi tahu atasan tentang kekeliruan yang baru saja terjadi.",
      "Membiarkan unggahan itu karena isinya tidak melanggar apa pun dan membuat akun terlihat lebih akrab.",
      "Menghapus unggahan itu, lalu lebih berhati-hati setiap kali berganti akun pada kesempatan berikutnya."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur tanggung jawab mengelola kanal digital resmi. Menghapus, melapor, dan memisahkan perangkat pengelola akun memperbaiki kekeliruan sekaligus mencegahnya terulang; membiarkan unggahan pribadi di akun resmi merusak citra dan wibawa instansi."
  },
  {
    id: "tkp-tik-114", sub: "TKP", topic: "tik",
    q: "Selama tiga tahun unit Anda memakai lembar kerja buatan Anda untuk mengelola data kegiatan. Kini kementerian mewajibkan aplikasi baru yang menurut Anda kurang luwes dan belum memuat beberapa fungsi yang biasa dipakai. Sikap Anda adalah …",
    opts: [
      "Tetap memakai lembar kerja lama dan mengisi aplikasi baru sekadarnya untuk memenuhi kewajiban pelaporan.",
      "Mempelajari aplikasi baru, memindahkan data unit ke dalamnya, dan menyampaikan fungsi yang kurang lewat kanal masukan resmi.",
      "Mengajak rekan-rekan menyurati kementerian agar unit Anda dikecualikan dari kewajiban memakai aplikasi itu.",
      "Memakai aplikasi baru sesuai kewajiban sambil tetap menyimpan lembar kerja lama sebagai cadangan pribadi.",
      "Mempelajari aplikasi baru sampai lancar, lalu memindahkan seluruh data unit ke dalamnya secara bertahap."
    ],
    w: [2, 5, 1, 3, 4],
    exp: "Mengukur keterbukaan terhadap perubahan sistem kerja. Beralih ke aplikasi baru sambil menyalurkan masukan lewat kanal resmi menunjukkan sikap adaptif sekaligus ikut memperbaiki sistem; menggalang penolakan mempertahankan kenyamanan pribadi di atas kepentingan data yang terpadu."
  },
  {
    id: "tkp-tik-115", sub: "TKP", topic: "tik",
    q: "Rekan satu tim menyerahkan draf laporan yang sebagian disusun dengan bantuan AI. Ketika membacanya, Anda menemukan beberapa angka dan kutipan peraturan yang tidak dapat Anda temukan sumbernya. Laporan harus dikirim besok. Yang Anda lakukan …",
    opts: [
      "Mengirim laporan apa adanya karena tanggung jawab atas isi bagian itu ada pada rekan yang menyusunnya.",
      "Menghapus semua angka dan kutipan yang meragukan supaya laporan tetap dapat dikirim tepat waktu.",
      "Memeriksa angka dan kutipan itu ke sumber resmi bersama rekan tersebut dan memperbaiki yang keliru.",
      "Mengembalikan draf itu kepadanya dengan catatan agar seluruh angka dan kutipannya diperiksa ulang sebelum besok.",
      "Menyampaikan kepada atasan bahwa rekan Anda memakai AI sehingga isi laporannya tidak dapat dipercaya."
    ],
    w: [1, 3, 5, 4, 2],
    exp: "Mengukur sikap kritis dalam memanfaatkan AI. Memverifikasi ke sumber resmi bersama rekan menjaga ketepatan laporan dan membangun kebiasaan memeriksa keluaran AI; mengirim apa adanya meloloskan informasi yang mungkin dikarang mesin."
  },
  {
    id: "tkp-tik-116", sub: "TKP", topic: "tik",
    q: "Anda diminta melatih perangkat desa memakai aplikasi keuangan desa. Pada pertemuan pertama terlihat sebagian peserta sudah mahir, sedangkan yang lain masih kesulitan menggunakan tetikus dan papan ketik. Yang Anda lakukan …",
    opts: [
      "Melanjutkan materi sesuai jadwal dan membagikan modul lengkap supaya peserta yang tertinggal belajar sendiri.",
      "Memperlambat seluruh materi mengikuti peserta yang paling tertinggal agar tidak ada yang terlewat.",
      "Menyarankan desa mengganti peserta yang belum terampil dengan staf lain yang lebih muda dan cekatan.",
      "Membagi peserta menurut kemampuan dan meminta yang mahir mendampingi yang lain saat praktik.",
      "Menyediakan waktu tambahan seusai sesi bagi peserta yang masih kesulitan mengikuti praktik."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur kemampuan menumbuhkan literasi digital orang lain. Mengelompokkan peserta dan memanfaatkan yang mahir sebagai pendamping membuat semua peserta maju sesuai kebutuhannya; meminta peserta diganti mengabaikan tugas melatih dan merendahkan mereka."
  },

  /* ── PROFESIONALISME ── */
  {
    id: "tkp-pro-101", sub: "TKP", topic: "profesional",
    q: "Anda ditugaskan melakukan perjalanan dinas selama tiga hari, tetapi seluruh pekerjaan ternyata selesai dalam dua hari. Rekan seperjalanan mengajak tetap tinggal sehari lagi untuk berwisata dan mengklaim biaya tiga hari penuh. Sikap Anda adalah …",
    opts: [
      "Mengikuti ajakan itu karena surat tugas memang berlaku tiga hari dan pekerjaan sudah selesai seluruhnya.",
      "Tetap tinggal sampai hari ketiga, tetapi mengisi waktu dengan merapikan laporan hasil perjalanan dinas.",
      "Pulang lebih awal sendirian tanpa mengomentari pilihan rekan dan tanpa mengubah laporan perjalanan.",
      "Pulang pada hari kedua dan mempertanggungjawabkan biaya sesuai jumlah hari yang benar-benar dijalani.",
      "Mengajak rekan pulang, melapor kepada atasan, dan mengklaim biaya sesuai hari yang dijalani."
    ],
    w: [1, 3, 2, 4, 5],
    exp: "Mengukur integritas dalam memakai anggaran negara. Pulang, melapor, dan mengklaim biaya sesuai hari yang dijalani menunjukkan kejujuran sekaligus mengajak rekan berbuat benar; berwisata dengan biaya dinas merupakan penyalahgunaan anggaran."
  },
  {
    id: "tkp-pro-102", sub: "TKP", topic: "profesional",
    q: "Kantor pertanahan menetapkan target jumlah bidang tanah yang harus Anda ukur setiap bulan. Menjelang akhir bulan target masih jauh, dan seorang rekan menyarankan menyalin batas dari peta lama tanpa mengecek ke lapangan. Sikap Anda adalah …",
    opts: [
      "Tetap mengukur sesuai standar, melaporkan capaian apa adanya, dan mengusulkan percepatan yang sah.",
      "Menyalin batas dari peta lama hanya untuk bidang yang menurut Anda tidak berpotensi sengketa.",
      "Tetap mengukur sesuai standar walaupun target tidak tercapai, lalu menerima apa pun penilaian atasan.",
      "Mengikuti saran itu bulan ini saja dan berjanji memperbaikinya dengan pengukuran ulang di kemudian hari.",
      "Meminta atasan menurunkan target bulan ini karena jumlah petugas ukur tidak sebanding dengan beban."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur keteguhan menjaga mutu di bawah tekanan target. Bekerja sesuai standar, jujur atas capaian, dan menawarkan cara mempercepat pekerjaan menjaga kepastian hukum hasil ukur; menyalin peta lama tanpa cek lapangan berisiko menimbulkan sengketa tanah."
  },
  {
    id: "tkp-pro-103", sub: "TKP", topic: "profesional",
    q: "Anda petugas verifikasi berkas permohonan bantuan usaha. Sahabat Anda sejak kuliah mengajukan permohonan dengan dua dokumen wajib yang belum ada, dan meminta Anda meloloskannya dulu karena pendaftaran ditutup besok. Sikap Anda adalah …",
    opts: [
      "Meloloskan berkasnya dengan catatan ia harus menyusulkan dokumen itu segera setelah pendaftaran ditutup.",
      "Menolak meloloskannya dengan penjelasan yang baik, lalu menunjukkan cara tercepat melengkapi dokumen sebelum pendaftaran ditutup.",
      "Meminta rekan lain memverifikasi berkasnya supaya Anda tidak perlu mengambil keputusan atas permohonan sahabat.",
      "Menjelaskan bahwa berkas tidak lengkap pasti ditolak sistem, lalu memintanya mencoba pada periode berikutnya.",
      "Menyampaikan bahwa berkasnya belum memenuhi syarat dan memperlakukannya sama seperti pemohon yang lain."
    ],
    w: [1, 5, 3, 2, 4],
    exp: "Mengukur profesionalisme saat hubungan pribadi berbenturan dengan prosedur. Menolak meloloskan sambil membantu sahabat melengkapi syarat secara sah menjaga aturan dan persahabatan; meloloskan berkas tak lengkap merupakan perlakuan istimewa yang merugikan pemohon lain."
  },
  {
    id: "tkp-pro-104", sub: "TKP", topic: "profesional",
    q: "Anggaran kegiatan pelatihan yang Anda kelola dipotong hampir separuh di tengah tahun, sedangkan jumlah peserta yang sudah terdaftar tidak berkurang. Yang Anda lakukan …",
    opts: [
      "Melaksanakan pelatihan untuk separuh peserta saja sesuai dana dan menunda sisanya sampai tahun depan.",
      "Menyampaikan kepada atasan bahwa pelatihan mustahil dilaksanakan dengan baik bila anggarannya hanya sebesar itu.",
      "Merancang ulang kegiatan dengan sesi daring, narasumber internal, dan tempat milik instansi.",
      "Memangkas jumlah hari pelatihan dan mengurangi konsumsi supaya semua peserta tetap dapat mengikuti kegiatan.",
      "Membatalkan kegiatan dan mengembalikan sisa anggaran supaya tidak timbul masalah pertanggungjawaban."
    ],
    w: [3, 2, 5, 4, 1],
    exp: "Mengukur kreativitas dan tanggung jawab dalam keterbatasan anggaran. Merancang ulang kegiatan dengan sumber daya yang ada menjaga tujuan pelatihan bagi semua peserta; membatalkan kegiatan menghindari kesulitan dengan mengorbankan hak peserta."
  },
  {
    id: "tkp-pro-105", sub: "TKP", topic: "profesional",
    q: "Dua rekan di unit Anda cuti panjang bersamaan sehingga pekerjaan mereka dilimpahkan kepada Anda. Dalam dua pekan Anda mulai kewalahan, dan beberapa tenggat berisiko terlewat. Yang Anda lakukan …",
    opts: [
      "Mengerjakan semuanya sebisanya dan menerima bila ada tenggat yang akhirnya terlewat karena keadaan memang sulit.",
      "Bekerja lembur setiap hari sampai semua selesai tanpa perlu membebani atasan dengan keluhan.",
      "Mendahulukan pekerjaan Anda sendiri dan membiarkan pekerjaan titipan menunggu rekan kembali dari cuti.",
      "Menyusun urutan prioritas, lalu membahasnya dengan atasan untuk membagi sebagian pekerjaan atau menggeser tenggat yang memungkinkan.",
      "Menyusun urutan prioritas sendiri dan mengerjakan yang paling mendesak lebih dahulu setiap hari."
    ],
    w: [2, 3, 1, 5, 4],
    exp: "Mengukur kemampuan mengelola beban kerja secara bertanggung jawab. Menyusun prioritas dan membicarakannya dengan atasan menjaga mutu serta tenggat yang paling penting; mengabaikan pekerjaan titipan berarti menolak tanggung jawab yang sudah diserahkan."
  },
  {
    id: "tkp-pro-106", sub: "TKP", topic: "profesional",
    q: "Anda ditempatkan di kantor kecamatan terpencil yang listriknya hanya menyala malam hari dan sinyalnya lemah. Setelah tiga bulan, seorang kerabat menawarkan bantuan mengurus kepindahan Anda ke kota melalui kenalannya. Sikap Anda adalah …",
    opts: [
      "Menolak tawaran itu, tetapi bekerja seperlunya saja sampai tiba waktunya dapat mengajukan pindah.",
      "Menerima tawaran itu karena kemampuan Anda akan lebih berguna di kantor yang sarananya memadai.",
      "Menolak tawaran itu dan menjalani tugas sampai masa penempatan Anda berakhir sesuai ketentuan.",
      "Menolak tawaran itu dan menyesuaikan jadwal kerja dengan jam listrik supaya tugas tetap selesai.",
      "Menolak tawaran itu, menyiasati keterbatasan sarana, dan mengusulkan perbaikan kepada pimpinan."
    ],
    w: [2, 1, 3, 4, 5],
    exp: "Mengukur komitmen terhadap penempatan dan aturan kepegawaian. Menolak jalur kenalan, menyiasati keterbatasan, dan mengusulkan perbaikan menunjukkan tanggung jawab sekaligus inisiatif; pindah lewat kenalan menyalahi ketentuan mutasi dan meninggalkan warga yang membutuhkan layanan."
  },
  {
    id: "tkp-pro-107", sub: "TKP", topic: "profesional",
    q: "Instansi Anda menerapkan dua hari kerja dari rumah setiap pekan. Di rumah tidak ada yang mengawasi, dan Anda mendapati pekerjaan sering baru tersentuh menjelang sore karena terselingi urusan rumah tangga. Yang Anda lakukan …",
    opts: [
      "Menetapkan jam kerja dan target harian di rumah, lalu melaporkan hasilnya kepada atasan tanpa diminta.",
      "Mengerjakan tugas pada malam hari saja asalkan semuanya selesai sebelum tenggat yang ditentukan.",
      "Menyiapkan ruang kerja khusus dan menetapkan jam kerja tetap supaya urusan rumah tidak menyela pekerjaan.",
      "Mengaktifkan status daring sepanjang hari supaya terlihat bekerja walaupun sedang mengurus hal lain.",
      "Menunggu atasan menanyakan kemajuan pekerjaan, baru kemudian mengejar bagian yang tertinggal."
    ],
    w: [5, 3, 4, 1, 2],
    exp: "Mengukur disiplin diri dalam pola kerja jarak jauh. Menetapkan jam kerja dan target lalu melaporkan hasil secara proaktif menjaga akuntabilitas tanpa perlu diawasi; berpura-pura daring menipu atasan dan merusak kepercayaan pada kerja hibrida."
  },
  {
    id: "tkp-pro-108", sub: "TKP", topic: "profesional",
    q: "Ketika merapikan data, Anda menemukan bahwa tiga bulan lalu Anda salah memasukkan luas bangunan seorang wajib pajak sehingga tagihannya lebih tinggi dari semestinya. Tagihan itu sudah dibayar dan tidak ada yang mengetahui kekeliruan tersebut. Sikap Anda adalah …",
    opts: [
      "Memperbaiki data untuk tagihan tahun depan saja supaya kesalahan yang sama tidak terulang lagi.",
      "Melapor kepada atasan dan memproses pembetulan serta pengembalian kelebihan bayarnya.",
      "Membiarkannya karena nilainya kecil dan wajib pajak yang bersangkutan tidak mengajukan keberatan.",
      "Menunggu sampai wajib pajak itu mengajukan keberatan, baru kemudian memprosesnya sesuai prosedur.",
      "Memperbaiki data di sistem dan memberi tahu wajib pajak agar ia mengajukan permohonan pengembalian."
    ],
    w: [3, 5, 1, 2, 4],
    exp: "Mengukur kejujuran mengakui kesalahan sendiri. Melapor dan memproses pembetulan beserta pengembalian memulihkan hak wajib pajak secara resmi; membiarkannya karena tidak ada yang tahu merugikan warga dan mencederai integritas."
  },
  {
    id: "tkp-pro-109", sub: "TKP", topic: "profesional",
    q: "Anda ditunjuk menjadi anggota panitia seleksi tenaga pendukung di instansi Anda. Saat membaca daftar pelamar, Anda mendapati keponakan Anda termasuk di dalamnya, dan belum ada anggota panitia lain yang mengetahuinya. Sikap Anda adalah …",
    opts: [
      "Tetap menilai semua pelamar seperti biasa karena Anda yakin mampu bersikap objektif terhadap siapa pun.",
      "Meminta keponakan Anda mengundurkan diri dari seleksi supaya tidak timbul persoalan di kemudian hari.",
      "Menyampaikan hubungan itu kepada ketua panitia dan mundur dari penilaian terhadap pelamar tersebut.",
      "Memberi keponakan Anda gambaran materi seleksi karena pelamar lain pun mungkin punya kenalan di dalam.",
      "Meminta ketua panitia menugaskan anggota lain menilai keponakan Anda tanpa menjelaskan alasannya."
    ],
    w: [2, 3, 5, 1, 4],
    exp: "Mengukur integritas dalam menghadapi benturan kepentingan. Menyatakan hubungan keluarga secara terbuka dan mundur dari penilaian menjaga keadilan seleksi; membocorkan gambaran materi merupakan kecurangan yang merugikan pelamar lain."
  },
  {
    id: "tkp-pro-110", sub: "TKP", topic: "profesional",
    q: "Hasil uji sampel air yang Anda tangani menunjukkan sungai di dekat permukiman tercemar melebihi baku mutu. Atasan meminta laporan itu ditahan dulu sampai acara peresmian sebuah program selesai pekan depan. Sikap Anda adalah …",
    opts: [
      "Menahan laporan sesuai permintaan karena penentuan waktu penyampaian merupakan kewenangan atasan.",
      "Menyampaikan hasil uji itu kepada wartawan kenalan Anda supaya masyarakat segera mengetahuinya.",
      "Menyerahkan laporan kepada atasan sesuai jadwal dan membiarkan beliau memutuskan kelanjutannya.",
      "Menjelaskan risiko bagi warga dan kewajiban pelaporannya, lalu menyerahkan laporan secara tertulis sesuai prosedur.",
      "Menyampaikan keberatan secara lisan, lalu mengikuti keputusan atasan sambil menyimpan salinan hasil uji."
    ],
    w: [2, 1, 3, 5, 4],
    exp: "Mengukur keberanian menegakkan aturan di hadapan atasan dengan cara yang patut. Menjelaskan risiko dan tetap menyerahkan laporan tertulis sesuai prosedur melindungi warga tanpa melangkahi jalur resmi; membocorkannya ke wartawan melanggar tata cara penyampaian informasi."
  },
  {
    id: "tkp-pro-111", sub: "TKP", topic: "profesional",
    q: "Sebuah peraturan baru mengubah tata cara pekerjaan utama Anda mulai bulan depan. Sosialisasi resmi belum dijadwalkan, sedangkan beban kerja Anda sedang tinggi. Yang Anda lakukan …",
    opts: [
      "Menunggu sosialisasi resmi dari instansi karena penafsiran sendiri atas peraturan baru berisiko keliru.",
      "Meminta ringkasan peraturan itu kepada rekan yang sudah membacanya supaya tidak menyita waktu kerja.",
      "Tetap bekerja dengan tata cara lama sampai ada teguran karena perubahan selalu perlu masa penyesuaian.",
      "Menyisihkan waktu setiap hari untuk mempelajari peraturan itu dan mencatat hal yang berubah bagi pekerjaan Anda.",
      "Mempelajarinya secara bertahap, mencatat perubahan pentingnya, dan membagikan ringkasannya kepada tim."
    ],
    w: [2, 3, 1, 4, 5],
    exp: "Mengukur kemauan belajar mandiri dan berbagi pengetahuan. Mempelajari peraturan lebih awal dan membagikan ringkasannya menyiapkan diri sekaligus tim sebelum aturan berlaku; bertahan dengan tata cara lama sampai ditegur berisiko menghasilkan pekerjaan yang tidak sah."
  },
  {
    id: "tkp-pro-112", sub: "TKP", topic: "profesional",
    q: "Anda pegawai BPBD yang sedang libur akhir pekan bersama keluarga di luar kota. Dari grup kantor Anda mengetahui banjir bandang melanda dua kecamatan dan posko kekurangan tenaga. Yang Anda lakukan …",
    opts: [
      "Menghubungi komandan posko untuk melapor posisi, menawarkan bantuan, dan kembali bila diperintahkan.",
      "Membantu dari jauh dengan merekap data korban yang masuk ke grup sambil menunggu perkembangan.",
      "Memantau perkembangan dari grup kantor dan bersiap berangkat bila ada panggilan resmi dari pimpinan.",
      "Melanjutkan liburan karena hak libur pegawai dijamin aturan dan sudah ada petugas piket yang bertugas.",
      "Mengirim pesan dukungan dan doa di grup kantor supaya rekan-rekan yang bertugas tetap bersemangat."
    ],
    w: [5, 4, 3, 1, 2],
    exp: "Mengukur dedikasi dan kesiapsiagaan pada tugas kemanusiaan. Melapor dan menawarkan diri kepada komandan posko menunjukkan tanggung jawab tanpa melangkahi garis komando; melanjutkan liburan saat posko kekurangan tenaga mengabaikan panggilan tugas."
  },
  {
    id: "tkp-pro-113", sub: "TKP", topic: "profesional",
    q: "Usulan program yang Anda susun sudah tiga kali dikembalikan atasan dengan catatan singkat “belum tajam”. Anda mulai merasa usaha Anda tidak dihargai. Sikap Anda adalah …",
    opts: [
      "Memperbaiki usulan itu sekali lagi berdasarkan perkiraan Anda tentang apa yang diinginkan atasan.",
      "Meminta waktu atasan untuk memahami harapannya, lalu memperbaiki usulan berdasarkan arahan itu.",
      "Meminta atasan menunjuk orang lain karena Anda sudah berusaha maksimal sebanyak tiga kali.",
      "Mempelajari contoh usulan yang pernah disetujui, lalu menyesuaikan usulan Anda dengan polanya.",
      "Mengirim ulang usulan dengan sedikit perubahan redaksi sambil berharap kali ini dapat diterima."
    ],
    w: [3, 5, 1, 4, 2],
    exp: "Mengukur ketangguhan dan keterbukaan terhadap umpan balik. Meminta penjelasan langsung tentang harapan atasan lalu memperbaiki usulan menyelesaikan sumber masalah; meminta digantikan menunjukkan sikap mudah menyerah."
  },
  {
    id: "tkp-pro-114", sub: "TKP", topic: "profesional",
    q: "Anda baru menggantikan seorang pegawai yang pindah tugas. Di lemari kerjanya Anda menemukan puluhan berkas permohonan warga yang belum diproses, sebagian sudah berumur lebih dari enam bulan. Yang Anda lakukan …",
    opts: [
      "Memproses berkas yang baru masuk lebih dulu karena tunggakan lama adalah tanggung jawab pegawai sebelumnya.",
      "Menghubungi pegawai sebelumnya untuk meminta penjelasan dan memintanya ikut menyelesaikan tunggakan itu.",
      "Mendata seluruh tunggakan, melaporkannya kepada atasan, lalu menyelesaikannya menurut urutan masuk sambil mengabari pemohon.",
      "Mengerjakan tunggakan itu sedikit demi sedikit di sela pekerjaan baru tanpa perlu melaporkannya.",
      "Melaporkan temuan itu kepada atasan dan menunggu arahan sebelum menyentuh berkas-berkas tersebut."
    ],
    w: [1, 2, 5, 4, 3],
    exp: "Mengukur tanggung jawab atas pekerjaan yang diwarisi. Mendata, melapor, dan menyelesaikan tunggakan secara berurutan memulihkan hak pemohon secara terbuka; mengabaikannya karena merasa bukan kesalahan sendiri memperpanjang kerugian warga."
  },
  {
    id: "tkp-pro-115", sub: "TKP", topic: "profesional",
    q: "Anda mengawasi beberapa petugas pendataan lapangan. Saat memeriksa hasil, Anda mencurigai seorang petugas mengisi sebagian kuesioner tanpa mendatangi rumah responden agar targetnya cepat tercapai. Yang Anda lakukan …",
    opts: [
      "Melaporkan petugas itu kepada pimpinan supaya ia langsung diganti dengan petugas lain yang lebih jujur.",
      "Memperbaiki sendiri isian yang janggal berdasarkan perkiraan supaya data tetap dapat dikirim tepat waktu.",
      "Meloloskan datanya kali ini karena tenggat sudah dekat, lalu mengingatkan semua petugas secara umum.",
      "Mencocokkan sebagian isiannya ke lapangan, lalu memintanya mendata ulang dan mencatat kejadian itu.",
      "Menegurnya secara pribadi dan memintanya mendatangi ulang rumah-rumah yang isiannya meragukan."
    ],
    w: [3, 1, 2, 5, 4],
    exp: "Mengukur ketegasan menjaga mutu data sebagai pengawas. Memeriksa kebenarannya di lapangan lalu meminta pendataan ulang memastikan data sahih dan memberi pembinaan yang adil; memperbaiki isian dengan perkiraan sama saja dengan ikut mengarang data."
  },
  {
    id: "tkp-pro-116", sub: "TKP", topic: "profesional",
    q: "Sudah enam bulan Anda ditugaskan menata arsip lama di gudang, pekerjaan yang berulang dan jarang diperhatikan pimpinan. Semangat Anda mulai menurun dan hasil harian ikut berkurang. Sikap Anda adalah …",
    opts: [
      "Bertahan mengerjakannya sesuai jam kerja sambil menunggu penugasan berikutnya datang dari pimpinan.",
      "Mengerjakannya seadanya saja karena hampir tidak ada yang memeriksa hasil penataan arsip di gudang.",
      "Meminta atasan memindahkan Anda ke pekerjaan lain yang lebih menantang dan lebih terlihat hasilnya.",
      "Menetapkan target harian untuk diri sendiri supaya kemajuan penataan arsip dapat Anda ukur.",
      "Menetapkan target harian dan mencari cara penataan yang lebih cepat, lalu mengusulkannya."
    ],
    w: [3, 1, 2, 4, 5],
    exp: "Mengukur motivasi diri dan orientasi pada perbaikan kerja. Menetapkan target dan mencari cara kerja yang lebih baik menjaga semangat sekaligus memberi nilai tambah; bekerja seadanya karena tidak diawasi menunjukkan rendahnya tanggung jawab."
  },

  /* ── ANTI-RADIKALISME ── */
  {
    id: "tkp-rad-101", sub: "TKP", topic: "antiradikal",
    q: "Anda guru di sebuah SMA negeri. Dari buku catatan seorang murid, Anda mengetahui pembina kegiatan keagamaan dari luar sekolah mengajarkan bahwa berteman dengan pemeluk agama lain harus dijauhi. Yang Anda lakukan …",
    opts: [
      "Menasihati murid itu agar tidak menelan mentah-mentah setiap ajaran yang ia terima dari pembinanya.",
      "Mendatangi pembina tersebut dan menegurnya dengan keras di depan para murid supaya ia jera.",
      "Melaporkannya kepada kepala sekolah dengan bukti catatan itu agar materi dan pembinanya ditinjau.",
      "Menyampaikan kekhawatiran Anda kepada guru pendamping kegiatan itu supaya ia lebih mengawasi isi materinya.",
      "Menganggapnya urusan pengelola kegiatan karena Anda tidak ditugaskan membina ekstrakurikuler tersebut."
    ],
    w: [3, 1, 5, 4, 2],
    exp: "Mengukur kepekaan terhadap bibit intoleransi di lingkungan pendidikan. Melapor kepada kepala sekolah dengan bukti memungkinkan peninjauan resmi terhadap materi dan pembinanya; menegur keras di depan murid merupakan tindakan sepihak yang dapat memperkeruh keadaan."
  },
  {
    id: "tkp-rad-102", sub: "TKP", topic: "antiradikal",
    q: "Di loket sebelah, Anda mendengar seorang rekan berulang kali meminta syarat tambahan yang tidak ada dalam aturan kepada pemohon penghayat kepercayaan, sambil berkomentar bahwa keyakinan mereka “tidak jelas”. Sikap Anda adalah …",
    opts: [
      "Tidak mencampuri karena setiap petugas bertanggung jawab atas loket dan keputusannya masing-masing.",
      "Menyarankan pemohon itu datang lagi pada hari lain ketika petugas yang berjaga sudah berganti.",
      "Menawarkan diri melayani pemohon itu di loket Anda sesuai persyaratan yang berlaku tanpa menyinggung sikap rekan.",
      "Memastikan pemohon terlayani sesuai aturan, mengingatkan rekan secara pribadi, dan melapor kepada atasan bila hal itu terulang.",
      "Mengingatkan rekan tersebut seusai jam layanan bahwa semua pemohon berhak atas syarat yang sama."
    ],
    w: [1, 2, 3, 5, 4],
    exp: "Mengukur sikap menolak diskriminasi berbasis keyakinan dalam layanan. Memastikan pemohon terlayani, mengingatkan rekan, dan menempuh pelaporan bila terulang melindungi hak warga sekaligus memperbaiki perilaku; diam saja membiarkan diskriminasi terus berlangsung."
  },
  {
    id: "tkp-rad-103", sub: "TKP", topic: "antiradikal",
    q: "Sekelompok pegawai rutin memakai ruang rapat kantor untuk kajian tertutup pada jam istirahat. Belakangan mereka menolak ketika pegawai lain hendak memakai ruangan itu dan menyebut kegiatan kelompok lain “tidak sesuai ajaran yang benar”. Sikap Anda adalah …",
    opts: [
      "Membiarkannya karena kegiatan keagamaan pegawai merupakan hak pribadi yang sebaiknya tidak diusik.",
      "Mengajak pegawai lain menduduki ruang rapat lebih dahulu supaya kelompok itu merasakan hal yang sama.",
      "Menyampaikan kepada kelompok itu bahwa ruang rapat adalah fasilitas bersama yang boleh dipakai siapa saja.",
      "Melaporkan keadaan itu kepada pengelola gedung supaya pemakaian ruang rapat ditertibkan kembali.",
      "Mengusulkan kepada pimpinan jadwal pemakaian ruang yang adil dan kegiatan yang terbuka bagi semua."
    ],
    w: [2, 1, 3, 4, 5],
    exp: "Mengukur kepedulian mencegah eksklusivisme di lingkungan kerja. Mengusulkan pengaturan resmi yang adil dan terbuka menyelesaikan penguasaan ruang tanpa memusuhi kegiatan keagamaan; membalas dengan menduduki ruangan hanya menajamkan permusuhan antarkelompok."
  },
  {
    id: "tkp-rad-104", sub: "TKP", topic: "antiradikal",
    q: "Anda staf kelurahan yang menerima permohonan surat pengantar kegiatan dari sebuah organisasi. Pada selebaran yang dilampirkan tertulis ajakan mengganti dasar negara dengan sistem lain. Yang Anda lakukan …",
    opts: [
      "Menahan prosesnya dan melaporkan permohonan beserta selebarannya kepada lurah untuk ditindaklanjuti.",
      "Menolak permohonan itu di tempat dan meminta pemohon segera meninggalkan kantor kelurahan.",
      "Memproses surat pengantar seperti biasa karena tugas Anda hanya memeriksa kelengkapan administrasi.",
      "Memotret selebaran itu dan menyebarkannya di media sosial supaya warga waspada terhadap organisasi tersebut.",
      "Menyampaikan kepada lurah bahwa ada permohonan yang isinya janggal, lalu menunggu arahan selanjutnya."
    ],
    w: [5, 3, 1, 2, 4],
    exp: "Mengukur kewaspadaan terhadap gerakan yang menolak dasar negara. Menahan proses dan melapor kepada lurah dengan bukti membuka penanganan melalui jalur resmi; memproses seperti biasa memberi legitimasi pada kegiatan yang bertentangan dengan Pancasila."
  },
  {
    id: "tkp-rad-105", sub: "TKP", topic: "antiradikal",
    q: "Anda admin media sosial instansi. Unggahan ucapan hari raya salah satu agama dibanjiri komentar yang saling menghina antarpemeluk agama, dan sebagian mulai mengajak memboikot kelompok tertentu. Yang Anda lakukan …",
    opts: [
      "Menutup kolom komentar pada unggahan itu supaya perdebatan tidak semakin panjang dan melebar.",
      "Menyembunyikan komentar berisi kebencian sesuai pedoman, mendokumentasikannya, lalu melapor.",
      "Membalas satu per satu komentar yang menghina dengan nada keras supaya para pelakunya merasa malu.",
      "Menghapus unggahan ucapan hari raya itu supaya akun instansi kembali tenang seperti semula.",
      "Menyembunyikan komentar yang melanggar pedoman, lalu mengunggah pesan singkat yang mengajak saling menghormati."
    ],
    w: [3, 5, 1, 2, 4],
    exp: "Mengukur ketegasan menghadapi ujaran kebencian di kanal resmi. Memoderasi sesuai pedoman, menyimpan bukti, dan melapor menghentikan penyebaran sekaligus membuka tindak lanjut resmi; membalas dengan nada keras menyeret akun instansi ke dalam pertengkaran."
  },
  {
    id: "tkp-rad-106", sub: "TKP", topic: "antiradikal",
    q: "Anda penanggung jawab acara resmi di kantor. Seorang rekan yang ditunjuk menjadi petugas meminta lagu kebangsaan ditiadakan dari susunan acara karena menurutnya hal itu tidak perlu dan bertentangan dengan pemahamannya. Sikap Anda adalah …",
    opts: [
      "Menceritakan sikapnya kepada rekan-rekan lain supaya mereka mengetahui pandangan orang tersebut.",
      "Menuruti permintaannya demi menjaga perasaan rekan dan kelancaran persiapan acara kantor.",
      "Mempertahankan susunan acara sesuai ketentuan, mengajaknya berdialog, dan melapor kepada atasan.",
      "Mengganti dirinya dengan petugas lain tanpa membahas alasannya supaya persiapan acara tidak terganggu.",
      "Mempertahankan susunan acara sesuai ketentuan dan menjelaskan kepadanya bahwa hal itu tidak dapat ditawar."
    ],
    w: [2, 1, 5, 3, 4],
    exp: "Mengukur keteguhan menjaga simbol negara dengan cara yang membina. Mempertahankan ketentuan, membuka dialog, dan melapor kepada atasan menegakkan aturan sambil memberi ruang pembinaan; menuruti permintaannya berarti mengalah pada penolakan terhadap simbol negara."
  },
  {
    id: "tkp-rad-107", sub: "TKP", topic: "antiradikal",
    q: "Anda guru di sekolah kawasan perbatasan. Murid-murid lebih hafal lagu dan tokoh negara tetangga karena siaran yang mereka tonton berasal dari sana, dan sebagian orang tua menganggap hal itu tidak menjadi soal. Yang Anda lakukan …",
    opts: [
      "Menerima keadaan itu sebagai kewajaran hidup di perbatasan yang jauh dari pusat pemerintahan.",
      "Menambah jam hafalan lagu nasional dan nama pahlawan dalam pelajaran di kelas setiap pekan.",
      "Melarang murid menonton siaran negara tetangga dan meminta orang tua mengawasinya di rumah.",
      "Merancang kegiatan menarik tentang Indonesia bersama orang tua dan tokoh masyarakat setempat.",
      "Mengadakan pemutaran film dan lomba bertema kebangsaan di sekolah pada hari-hari besar nasional."
    ],
    w: [1, 3, 2, 5, 4],
    exp: "Mengukur inisiatif menumbuhkan rasa kebangsaan secara positif. Kegiatan menarik yang melibatkan orang tua dan tokoh masyarakat menumbuhkan kecintaan dari lingkungan terdekat murid; menerima keadaan begitu saja membiarkan ikatan kebangsaan generasi muda melemah."
  },
  {
    id: "tkp-rad-108", sub: "TKP", topic: "antiradikal",
    q: "Anda anggota panitia peringatan hari besar keagamaan di kantor. Seorang anggota mengusulkan penceramah yang populer di media sosial, tetapi rekaman ceramahnya kerap merendahkan kelompok lain dan menyindir dasar negara. Sikap Anda adalah …",
    opts: [
      "Menyetujui dengan syarat penceramah itu diminta berjanji tidak menyinggung kelompok lain.",
      "Menyetujui usul itu karena penceramah populer akan membuat acara ramai dan panitia dinilai berhasil.",
      "Tidak ikut menentukan penceramah dan menyerahkan sepenuhnya kepada ketua panitia yang lebih berwenang.",
      "Menyampaikan keberatan Anda dalam rapat panitia dengan menunjukkan contoh rekaman ceramahnya.",
      "Menunjukkan rekaman itu kepada panitia dan mengusulkan penceramah lain yang menyejukkan."
    ],
    w: [3, 1, 2, 4, 5],
    exp: "Mengukur kehati-hatian mencegah masuknya paham intoleran ke lingkungan kerja. Menunjukkan rekam jejaknya dan menawarkan pengganti yang menyejukkan mencegah masalah dengan cara yang membangun; menyetujui demi ramainya acara memberi panggung bagi ujaran intoleran."
  },
  {
    id: "tkp-rad-109", sub: "TKP", topic: "antiradikal",
    q: "Di lingkungan tempat tinggal Anda beredar kabar bahwa sebuah rumah kontrakan dipakai kelompok yang dianggap menyimpang. Sejumlah warga berencana mendatangi dan membubarkan penghuninya malam ini, dan mengajak Anda ikut. Sikap Anda adalah …",
    opts: [
      "Menolak ikut, menenangkan warga, dan mengajak ketua RT melapor kepada aparat yang berwenang.",
      "Ikut mendatangi rumah itu supaya dapat mencegah warga berbuat kasar ketika berada di lokasi.",
      "Menolak ikut dan tetap di rumah karena urusan seperti itu sebaiknya tidak melibatkan seorang ASN.",
      "Ikut bersama warga karena keresahan lingkungan harus segera diselesaikan sebelum meluas.",
      "Menolak ikut dan menghubungi petugas kepolisian setempat untuk memberitahukan rencana warga itu."
    ],
    w: [5, 2, 3, 1, 4],
    exp: "Mengukur sikap menolak main hakim sendiri. Menenangkan warga dan mendorong pelaporan lewat ketua RT kepada aparat mencegah kekerasan sekaligus menyalurkan keresahan secara sah; ikut membubarkan berarti terlibat dalam tindakan melawan hukum."
  },
  {
    id: "tkp-rad-110", sub: "TKP", topic: "antiradikal",
    q: "Anda memproses permohonan izin penggunaan gedung pertemuan milik pemerintah daerah. Atasan memberi isyarat agar permohonan dari sebuah komunitas agama minoritas “dicarikan alasan untuk ditolak”, padahal syaratnya lengkap. Sikap Anda adalah …",
    opts: [
      "Menunda prosesnya tanpa kepastian sampai tanggal acara mereka terlewat dengan sendirinya.",
      "Menyampaikan dengan santun bahwa syaratnya lengkap dan meminta arahan tertulis bila ditolak.",
      "Menolak permohonan itu dengan alasan gedung sedang dalam perbaikan sesuai isyarat atasan.",
      "Memproses permohonan sesuai aturan tanpa menanggapi isyarat itu, lalu menunggu bagaimana reaksi atasan nanti.",
      "Mengalihkan berkas itu kepada rekan lain supaya Anda tidak terlibat langsung dalam keputusan tersebut."
    ],
    w: [2, 5, 1, 4, 3],
    exp: "Mengukur keberanian menolak diskriminasi berbasis keyakinan. Menegaskan kelengkapan syarat dan meminta arahan tertulis menjaga perlakuan setara dengan tetap menghormati atasan; menolak dengan alasan yang dikarang merupakan diskriminasi sekaligus kebohongan."
  },
  {
    id: "tkp-rad-111", sub: "TKP", topic: "antiradikal",
    q: "Perpustakaan sekolah tempat Anda bertugas menerima sumbangan ratusan buku. Saat mendata, Anda menemukan beberapa judul yang isinya mengajak membenci kelompok lain dan membenarkan kekerasan. Yang Anda lakukan …",
    opts: [
      "Memasukkan semuanya ke rak karena menyeleksi isi buku sumbangan bukan bagian dari tugas pendataan.",
      "Mengembalikan buku-buku itu kepada penyumbangnya tanpa perlu menjelaskan alasan pengembaliannya.",
      "Memisahkan buku-buku itu dan melaporkannya kepada kepala sekolah untuk ditelaah lebih lanjut.",
      "Memusnahkan sendiri buku-buku itu secara diam-diam supaya tidak sempat terbaca oleh murid mana pun.",
      "Memisahkan buku-buku itu dari koleksi dan mencatatnya sebagai bahan yang tidak layak dipinjamkan."
    ],
    w: [1, 3, 5, 2, 4],
    exp: "Mengukur kewaspadaan terhadap bahan bacaan bermuatan kekerasan. Memisahkan dan melaporkannya kepada kepala sekolah melindungi murid sambil menyerahkan penilaian kepada pihak berwenang; memajangnya di rak membuka akses murid pada ajakan kebencian."
  },
  {
    id: "tkp-rad-112", sub: "TKP", topic: "antiradikal",
    q: "Dalam rapat daring lintas instansi, seorang peserta melontarkan candaan yang merendahkan suku tertentu. Sebagian peserta tertawa, sedangkan seorang rekan Anda yang berasal dari suku itu terdiam dan mematikan kameranya. Sikap Anda adalah …",
    opts: [
      "Mengirim pesan pribadi kepada rekan Anda seusai rapat untuk menyampaikan rasa prihatin Anda.",
      "Diam saja selama rapat karena menegur peserta dari instansi lain bukan kewenangan Anda.",
      "Ikut tertawa kecil supaya suasana rapat tetap cair dan Anda tidak dianggap kaku oleh peserta lain.",
      "Dengan sopan meminta forum menghindari candaan semacam itu, lalu menghubungi rekan Anda seusai rapat untuk memberi dukungan.",
      "Mengalihkan pembicaraan ke agenda rapat supaya candaan itu tidak berlanjut lebih jauh lagi."
    ],
    w: [3, 2, 1, 5, 4],
    exp: "Mengukur keberanian merawat kebinekaan dalam pergaulan kerja. Mengingatkan forum dengan sopan dan memberi dukungan kepada rekan menghentikan candaan yang merendahkan tanpa mempermalukan siapa pun; ikut tertawa membenarkan penghinaan terhadap suku tertentu."
  },
  {
    id: "tkp-rad-113", sub: "TKP", topic: "antiradikal",
    q: "Di meja layanan kantor Anda tiba-tiba ada kotak sumbangan dari yayasan yang tidak dikenal. Brosurnya menyebut dana dipakai untuk “membela saudara seiman melawan musuh” tanpa keterangan izin maupun alamat yang jelas. Yang Anda lakukan …",
    opts: [
      "Menyingkirkan kotak itu dari meja layanan dan menyimpannya di gudang tanpa perlu membahasnya.",
      "Memindahkan kotak itu ke sudut ruangan yang jarang dilihat pengunjung supaya tidak mencolok.",
      "Membiarkannya karena bersedekah itu baik dan setiap pengunjung bebas memilih mau menyumbang atau tidak.",
      "Menyingkirkan kotak itu dan menanyakan kepada rekan-rekan siapa yang mengizinkannya diletakkan di sana.",
      "Menyingkirkan kotak itu dan melaporkannya kepada atasan agar asal-usul dan izinnya diperiksa."
    ],
    w: [3, 2, 1, 4, 5],
    exp: "Mengukur kewaspadaan terhadap penggalangan dana yang tidak jelas. Menyingkirkan kotak dari fasilitas layanan dan melaporkannya untuk diperiksa mencegah kantor dipakai menghimpun dana bagi tujuan yang meragukan; membiarkannya memberi kesan instansi merestui penggalangan itu."
  },
  {
    id: "tkp-rad-114", sub: "TKP", topic: "antiradikal",
    q: "Seorang rekan dijauhi teman-teman seruangan setelah beredar kabar bahwa ia menganut aliran keagamaan yang berbeda dari kebanyakan pegawai. Ia tidak lagi diajak makan siang dan namanya dikeluarkan dari grup percakapan tidak resmi. Sikap Anda adalah …",
    opts: [
      "Tetap melibatkannya seperti biasa dan mengajak rekan-rekan lain menghentikan pengucilan itu.",
      "Bersikap baik kepadanya hanya saat berdua, tetapi menjaga jarak ketika bersama rekan-rekan lain.",
      "Tetap mengajaknya makan siang dan melibatkannya dalam pekerjaan tim seperti sebelum kabar itu beredar.",
      "Ikut menjaga jarak supaya Anda tidak ikut dijauhi oleh rekan-rekan seruangan yang lain.",
      "Tetap bekerja sama dengannya secara wajar tanpa mencampuri sikap rekan-rekan yang lain."
    ],
    w: [5, 2, 4, 1, 3],
    exp: "Mengukur sikap melindungi rekan dari perundungan berbasis keyakinan. Tetap merangkulnya dan mengajak rekan lain menghentikan pengucilan memulihkan suasana kerja yang saling menghormati; ikut menjaga jarak menjadikan Anda bagian dari perlakuan diskriminatif."
  },
  {
    id: "tkp-rad-115", sub: "TKP", topic: "antiradikal",
    q: "Anda ditunjuk menjadi ketua panitia perayaan hari kemerdekaan di kelurahan. Warga dua RW masih saling curiga setelah perselisihan bernuansa SARA beberapa bulan lalu, dan masing-masing ingin menggelar acara sendiri. Yang Anda lakukan …",
    opts: [
      "Mengizinkan tiap RW menggelar acaranya sendiri supaya perayaan berjalan tanpa risiko keributan.",
      "Membentuk panitia gabungan dan merancang lomba yang mencampur warga kedua RW dalam satu regu.",
      "Menggelar satu acara bersama di kantor kelurahan dan mengundang warga kedua RW untuk hadir.",
      "Meniadakan perayaan tahun ini sampai hubungan warga kedua RW benar-benar pulih kembali.",
      "Menggelar acara terpisah, tetapi meminta tiap RW mengirim wakil untuk hadir di acara RW lainnya."
    ],
    w: [2, 5, 4, 1, 3],
    exp: "Mengukur inisiatif merajut kembali persatuan warga. Panitia gabungan dan regu campuran membuat warga bekerja sama secara langsung sehingga kecurigaan mencair; meniadakan perayaan menghilangkan kesempatan pemulihan dan membiarkan sekat tetap ada."
  },
  {
    id: "tkp-rad-116", sub: "TKP", topic: "antiradikal",
    q: "Sekelompok warga mendatangi kantor Anda dengan marah sambil menunjukkan video viral yang menuduh instansi Anda menolak melayani pemeluk agama tertentu. Anda mengetahui video itu potongan dari kejadian yang berbeda. Sikap Anda adalah …",
    opts: [
      "Membantah tuduhan itu dengan nada tinggi supaya warga menyadari bahwa mereka termakan video palsu.",
      "Meminta petugas keamanan mengarahkan warga keluar karena kedatangan mereka mengganggu pelayanan.",
      "Menerima mereka dengan tenang, menjelaskan duduk perkaranya, lalu meminta humas segera menerbitkan klarifikasi resmi.",
      "Menerima mereka dengan tenang dan menjelaskan kejadian sebenarnya sampai mereka merasa cukup puas.",
      "Meminta mereka menyampaikan keberatan secara tertulis untuk diteruskan kepada pimpinan instansi."
    ],
    w: [1, 2, 5, 4, 3],
    exp: "Mengukur ketenangan menghadapi provokasi bermuatan SARA. Menjelaskan fakta dengan tenang dan mendorong klarifikasi resmi meredakan kemarahan sekaligus menghentikan penyebaran kabar keliru; membantah dengan nada tinggi dapat menyulut emosi warga."
  }
]);
