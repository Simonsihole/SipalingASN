/*
 * BANK SOAL TWK — GELOMBANG 2
 * ------------------------------------------------------------------
 * Lanjutan data/bank-twk.js dengan format yang sama:
 *   { id, sub: "TWK", topic, q, opts: [5 pilihan], ans: indeks 0–4, exp }
 * topic: nasionalisme | integritas | belanegara | pilar | bahasa
 *
 * - id melanjutkan penomoran file pertama dan harus tetap unik.
 * - Urutan pilihan diacak mesin; tambahkan fixed: true bila urutan
 *   pilihan harus tetap (misalnya nomor kalimat (1)–(5)).
 * - Kutipan di dalam teks memakai kutip tipografis “ ”.
 */
CPNS.bank.add([

  /* ======================== INTEGRITAS (16) ======================== */

  {
    id: "twk-int-021", sub: "TWK", topic: "integritas",
    q: "Ketentuan pengendalian gratifikasi membedakan pemberian yang wajib dilaporkan dan yang tidak. Di antara penerimaan berikut, yang wajar diterima seorang aparatur tanpa perlu dilaporkan adalah …",
    opts: [
      "voucher belanja dari rekanan yang sedang mengikuti tender di kantornya",
      "tiket perjalanan wisata dari pemohon izin yang berkasnya ia tangani",
      "tas dan alat tulis seminar yang dibagikan sama kepada seluruh peserta",
      "potongan harga khusus dari penyedia jasa karena jabatan yang ia pegang",
      "uang saku dari pihak yang sedang diperiksa oleh unit kerjanya"
    ],
    ans: 2,
    exp: "Perlengkapan seminar yang berlaku umum bagi semua peserta tidak berkaitan dengan jabatan penerimanya sehingga bukan gratifikasi yang wajib dilaporkan. Empat pemberian lainnya terkait jabatan dan berpotensi memengaruhi keputusan."
  },
  {
    id: "twk-int-022", sub: "TWK", topic: "integritas",
    q: "Bu Ratna ditunjuk sebagai penguji wawancara dalam seleksi tenaga kontrak di instansinya. Ketika membaca daftar pelamar, ia mendapati keponakannya ikut melamar. Langkah yang paling menjaga integritas proses seleksi adalah …",
    opts: [
      "tetap menguji keponakannya sambil bertekad dalam hati untuk bersikap objektif",
      "memberi nilai rendah kepada keponakannya agar tidak dituduh memihak",
      "memberi tahu keponakannya kisi-kisi pertanyaan lalu menguji seperti biasa",
      "meminta keponakannya mengundurkan diri agar persoalan cepat selesai",
      "melaporkan hubungan itu kepada ketua panitia dan meminta diganti"
    ],
    ans: 4,
    exp: "Hubungan keluarga dengan pelamar adalah benturan kepentingan yang harus diungkapkan, lalu penguji tidak ikut menilai pelamar tersebut. Sengaja memberi nilai rendah atau memaksa pelamar mundur sama tidak adilnya dengan memihak."
  },
  {
    id: "twk-int-023", sub: "TWK", topic: "integritas",
    q: "Anda mengetahui seorang rekan beberapa kali mengubah angka pada kuitansi belanja kantor, dan Anda memiliki salinan buktinya. Cara pelaporan yang paling tepat adalah …",
    opts: [
      "menyampaikannya melalui saluran pengaduan resmi instansi disertai bukti",
      "mengunggah bukti itu ke media sosial agar segera menjadi perhatian publik",
      "menceritakannya kepada rekan-rekan lain supaya ia merasa malu sendiri",
      "menyimpan bukti itu sebagai pegangan bila suatu saat berselisih dengannya",
      "menegurnya sekali secara pribadi lalu menganggap persoalan itu selesai"
    ],
    ans: 0,
    exp: "Dugaan pelanggaran yang berulang dilaporkan melalui saluran pengaduan resmi disertai bukti agar dapat ditindaklanjuti dan pelapor terlindungi. Memviralkan, menggunjingkan, atau menyimpan bukti untuk kepentingan sendiri tidak menghentikan pelanggaran."
  },
  {
    id: "twk-int-024", sub: "TWK", topic: "integritas",
    q: "Menjelang libur panjang, atasan menawari Anda memakai mobil operasional kantor untuk pulang kampung bersama keluarga, dengan syarat bahan bakar ditanggung sendiri. Sikap yang paling tepat adalah …",
    opts: [
      "menerima karena tawaran datang dari atasan dan bahan bakar dibayar sendiri",
      "menerima asalkan mobil dikembalikan dalam keadaan bersih dan terawat",
      "menolak dengan santun karena kendaraan dinas hanya untuk keperluan kedinasan",
      "menerima, tetapi menutupi tanda kendaraan dinas agar tidak menarik perhatian",
      "menolak, lalu menyarankan agar mobil itu dipinjamkan kepada pegawai lain"
    ],
    ans: 2,
    exp: "Kendaraan dinas adalah barang milik negara yang hanya boleh dipakai untuk kepentingan dinas, siapa pun yang mengizinkan. Menanggung bahan bakar tidak mengubah penyalahgunaan fasilitas menjadi benar."
  },
  {
    id: "twk-int-025", sub: "TWK", topic: "integritas",
    q: "Anda ditugaskan melakukan perjalanan dinas selama lima hari dan telah menerima uang harian untuk lima hari. Ternyata pekerjaan selesai dalam tiga hari. Tindakan yang paling berintegritas adalah …",
    opts: [
      "tetap tinggal dua hari lagi di kota tujuan agar sesuai dengan isi surat tugas",
      "pulang lebih awal, tetapi melaporkan perjalanan tetap selama lima hari",
      "membagi sisa uang harian dengan rekan yang ikut dalam perjalanan itu",
      "pulang, melaporkan tiga hari yang dijalani, dan mengembalikan kelebihan uang",
      "menyimpan sisa uang harian untuk keperluan perjalanan dinas berikutnya"
    ],
    ans: 3,
    exp: "Biaya perjalanan dinas dipertanggungjawabkan sesuai jumlah hari yang benar-benar dijalani, dan kelebihannya dikembalikan. Memperpanjang tinggal tanpa keperluan atau melaporkan hari fiktif merugikan keuangan negara."
  },
  {
    id: "twk-int-026", sub: "TWK", topic: "integritas",
    q: "Menjelang pemilihan kepala daerah, kepala kantor meminta para pegawai memasang spanduk salah satu pasangan calon di pagar kantor. Sikap yang paling tepat bagi seorang aparatur sipil negara adalah …",
    opts: [
      "memasangnya karena setiap perintah atasan wajib dilaksanakan bawahan",
      "menolak dengan santun karena aparatur wajib netral terhadap semua calon",
      "memasangnya pada malam hari agar tidak terlihat oleh masyarakat sekitar",
      "memasang spanduk seluruh pasangan calon supaya kantor terlihat adil",
      "meminta petugas kebersihan yang memasangnya agar pegawai tidak terlibat"
    ],
    ans: 1,
    exp: "Aparatur sipil negara wajib netral, dan fasilitas negara dilarang digunakan untuk kampanye siapa pun. Perintah atasan yang melanggar ketentuan tidak wajib dipatuhi dan dapat dilaporkan melalui saluran pengawasan."
  },
  {
    id: "twk-int-027", sub: "TWK", topic: "integritas",
    q: "Seorang petugas pendaftaran salah memasukkan data sehingga bantuan untuk seorang warga tertunda. Kesalahan itu belum diketahui siapa pun. Ia segera melapor kepada atasannya, memperbaiki data, dan menghubungi warga tersebut untuk meminta maaf. Nilai antikorupsi yang paling menonjol dari tindakannya adalah …",
    opts: ["sederhana", "mandiri", "kerja keras", "tanggung jawab", "adil"],
    ans: 3,
    exp: "Mengakui kesalahan, memperbaikinya, dan menanggung akibatnya tanpa menunggu ketahuan menunjukkan nilai tanggung jawab."
  },
  {
    id: "twk-int-028", sub: "TWK", topic: "integritas",
    q: "Setelah penghasilannya meningkat, seorang kepala bidang tetap memakai kendaraan lamanya, menolak ajakan rekan-rekannya untuk bergaya hidup mewah, dan membelanjakan uang sesuai kebutuhan. Nilai antikorupsi yang paling tercermin adalah …",
    opts: ["berani", "sederhana", "disiplin", "peduli", "kerja keras"],
    ans: 1,
    exp: "Sederhana berarti hidup sesuai kebutuhan dan kemampuan, tidak berlebihan. Gaya hidup mewah yang melampaui penghasilan sering menjadi pendorong korupsi."
  },
  {
    id: "twk-int-029", sub: "TWK", topic: "integritas",
    q: "Di sebuah kantor layanan, petugas memproses berkas menurut nomor antrean. Ketika seorang pejabat daerah datang dan meminta didahulukan, petugas tetap mempersilakannya mengambil nomor seperti warga lain. Nilai antikorupsi yang paling tercermin adalah …",
    opts: ["adil", "mandiri", "sederhana", "kerja keras", "peduli"],
    ans: 0,
    exp: "Adil berarti memperlakukan setiap orang sama sesuai haknya tanpa membedakan kedudukan. Mendahulukan seseorang karena jabatannya adalah perlakuan istimewa yang merusak kepercayaan publik."
  },
  {
    id: "twk-int-030", sub: "TWK", topic: "integritas",
    q: "Di unit kerjanya, Sinta terbiasa menghargai rekan yang berbeda suku dan agama, suka menolong, serta menjaga suasana kerja tetap nyaman bagi semua. Nilai dasar aparatur sipil negara yang paling tercermin adalah …",
    opts: ["Akuntabel", "Kompeten", "Loyal", "Adaptif", "Harmonis"],
    ans: 4,
    exp: "Harmonis berarti saling peduli dan menghargai perbedaan: menghargai setiap orang apa pun latar belakangnya, suka menolong, dan membangun lingkungan kerja yang kondusif."
  },
  {
    id: "twk-int-031", sub: "TWK", topic: "integritas",
    q: "Ketika instansinya mengganti cara kerja lama dengan sistem daring, Pak Yusuf tidak mengeluh. Ia antusias mencoba cara kerja baru itu dan mengusulkan penyederhanaan alur yang selama ini berbelit. Nilai dasar aparatur sipil negara yang paling tercermin adalah …",
    opts: ["Loyal", "Akuntabel", "Adaptif", "Harmonis", "Kolaboratif"],
    ans: 2,
    exp: "Adaptif berarti terus berinovasi dan antusias menghadapi perubahan: cepat menyesuaikan diri, memperbaiki cara kerja, dan bertindak proaktif."
  },
  {
    id: "twk-int-032", sub: "TWK", topic: "integritas",
    q: "Untuk menurunkan angka tengkes (stunting) di wilayahnya, seorang kepala puskesmas mengajak dinas pertanian, pemerintah desa, dan kader posyandu menyusun program bersama, serta memberi ruang bagi setiap pihak untuk berkontribusi. Nilai dasar aparatur sipil negara yang paling tercermin adalah …",
    opts: ["Loyal", "Kolaboratif", "Akuntabel", "Kompeten", "Adaptif"],
    ans: 1,
    exp: "Kolaboratif berarti membangun kerja sama yang sinergis: memberi kesempatan kepada berbagai pihak untuk berkontribusi dan terbuka bekerja sama untuk menghasilkan nilai tambah."
  },
  {
    id: "twk-int-033", sub: "TWK", topic: "integritas",
    q: "Saat berbelanja keperluan kantor, pemilik toko menawari Anda nota dengan harga yang dinaikkan, dan selisihnya boleh Anda ambil. Tindakan yang paling tepat adalah …",
    opts: [
      "menerima nota itu, tetapi memasukkan selisihnya ke kas unit kerja",
      "meminta nota kosong agar angkanya dapat disesuaikan dengan anggaran",
      "menolak tawaran itu, tetapi meminta potongan harga untuk diri sendiri",
      "menerima karena tawaran itu datang dari pihak toko, bukan dari Anda",
      "menolak tawaran itu dan meminta nota sesuai harga yang sebenarnya"
    ],
    ans: 4,
    exp: "Bukti pengeluaran harus mencerminkan transaksi yang sebenarnya. Nota yang dinaikkan atau dikosongkan adalah pemalsuan pertanggungjawaban keuangan, untuk siapa pun selisihnya."
  },
  {
    id: "twk-int-034", sub: "TWK", topic: "integritas",
    q: "Karena jabatannya, seorang perencana mengetahui lokasi jalan baru yang belum diumumkan. Kerabatnya meminta bocoran lokasi itu agar dapat membeli tanah di sekitarnya sebelum harga naik. Sikap yang paling tepat adalah …",
    opts: [
      "menolak karena informasi jabatan tidak boleh dipakai untuk keuntungan pribadi",
      "memberi tahu secara samar-samar agar tidak dianggap membocorkan rahasia",
      "memberi tahu asalkan kerabatnya berjanji tidak menyebarkannya kepada pihak lain",
      "membeli sendiri tanah itu atas nama orang lain supaya tidak mudah terlacak",
      "memberi tahu setelah meminta bagian dari keuntungan penjualan tanah nanti"
    ],
    ans: 0,
    exp: "Memanfaatkan informasi yang diperoleh karena jabatan untuk menguntungkan diri atau kerabat merupakan penyalahgunaan wewenang dan benturan kepentingan. Informasi yang belum diumumkan harus dijaga sampai dibuka secara resmi bagi semua pihak."
  },
  {
    id: "twk-int-035", sub: "TWK", topic: "integritas",
    q: "Sebagai pegawai baru, Anda mendapati petugas di unit Anda biasa meminta “uang administrasi” yang tidak ada dasar aturannya kepada pemohon, lalu membaginya setiap akhir pekan. Seorang rekan berkata bahwa hal itu sudah menjadi tradisi. Sikap yang paling tepat adalah …",
    opts: [
      "ikut menerima bagian agar tidak dikucilkan oleh rekan-rekan di unit kerja",
      "menolak bagian Anda, tetapi membiarkan kebiasaan itu terus berjalan",
      "menerima bagian itu lalu menyumbangkan seluruhnya ke tempat ibadah",
      "menolak ikut serta dan melaporkannya melalui saluran pengawasan internal",
      "menunggu sampai ada pemohon yang mengeluh sebelum menentukan sikap"
    ],
    ans: 3,
    exp: "Pungutan tanpa dasar aturan adalah pungutan liar, dan kebiasaan tidak menjadikannya sah. Menolak ikut serta saja belum cukup; praktiknya perlu dilaporkan agar dihentikan."
  },
  {
    id: "twk-int-036", sub: "TWK", topic: "integritas",
    q: "Menjelang seleksi aparatur sipil negara, seseorang yang mengaku memiliki “orang dalam” menawarkan jaminan kelulusan kepada Anda dengan imbalan sejumlah uang. Sikap yang paling tepat adalah …",
    opts: [
      "menerima tawaran itu sebagai cadangan sambil tetap belajar dengan giat",
      "menawar imbalannya dan baru membayar setelah benar-benar dinyatakan lulus seleksi",
      "menolak tawaran itu dan melaporkannya ke saluran pengaduan panitia seleksi",
      "menolak, lalu meneruskan tawaran itu kepada teman yang lebih membutuhkan",
      "meminta bukti kelulusan peserta lain terlebih dahulu sebelum memutuskan"
    ],
    ans: 2,
    exp: "Kelulusan seleksi ditentukan oleh hasil tes yang transparan, bukan oleh perantara. Tawaran semacam itu adalah penipuan atau percobaan suap; menolak dan melaporkannya menunjukkan kejujuran sejak sebelum menjadi aparatur."
  },

  /* ======================= BELA NEGARA (16) ======================== */

  {
    id: "twk-bel-021", sub: "TWK", topic: "belanegara",
    q: "Seorang mahasiswa informatika tidak sengaja menemukan celah keamanan pada situs layanan publik milik pemerintah daerah. Tindakan yang paling mencerminkan bela negara di ruang siber adalah …",
    opts: [
      "memamerkan celah itu di media sosial agar pengelolanya merasa malu",
      "memanfaatkan celah itu untuk mengunduh data warga sebagai bukti",
      "membiarkannya karena keamanan situs bukan tanggung jawabnya",
      "menawarkan informasi tentang celah itu kepada pihak yang berminat",
      "melaporkannya kepada pengelola situs dan tidak menyebarkannya"
    ],
    ans: 4,
    exp: "Melaporkan celah keamanan secara bertanggung jawab melindungi data warga dan layanan publik. Menyebarluaskan, mengeksploitasi, atau menjualnya justru membuka jalan bagi serangan siber."
  },
  {
    id: "twk-bel-022", sub: "TWK", topic: "belanegara",
    q: "Sebagian besar penduduk usia produktif di suatu provinsi merantau ke kota besar sehingga desa-desa kekurangan tenaga kerja dan pembangunan tersendat. Dalam konsepsi ketahanan nasional, persoalan tersebut terutama menyangkut gatra …",
    opts: ["geografi", "demografi", "sumber kekayaan alam", "ideologi", "pertahanan dan keamanan"],
    ans: 1,
    exp: "Jumlah, komposisi, kualitas, dan persebaran penduduk termasuk gatra demografi (kependudukan), salah satu dari tiga gatra alamiah di samping geografi dan sumber kekayaan alam."
  },
  {
    id: "twk-bel-023", sub: "TWK", topic: "belanegara",
    q: "Sebuah negara tetap stabil ketika dilanda krisis karena pangannya cukup, masyarakatnya rukun, dan pemerintahnya dipercaya. Gambaran itu sesuai dengan hakikat ketahanan nasional, yaitu …",
    opts: [
      "kekuatan militer yang mampu mengalahkan negara mana pun di kawasan",
      "kebijakan menutup diri dari pengaruh dan kerja sama dengan luar negeri",
      "keadaan tanpa ancaman sehingga kewaspadaan tidak lagi diperlukan",
      "kondisi dinamis bangsa yang berisi keuletan dan ketangguhan menghadapi ancaman",
      "kemampuan pemerintah pusat mengatur seluruh urusan pemerintah daerah"
    ],
    ans: 3,
    exp: "Ketahanan nasional adalah kondisi dinamis bangsa yang berisi keuletan dan ketangguhan untuk mengembangkan kekuatan nasional dalam menghadapi ancaman, tantangan, hambatan, dan gangguan dari dalam maupun luar. Cakupannya menyeluruh, tidak hanya militer."
  },
  {
    id: "twk-bel-024", sub: "TWK", topic: "belanegara",
    q: "Sebuah kantor pemerintah memasang panel surya, mengganti lampu dengan jenis hemat energi, dan mewajibkan pegawai mematikan perangkat yang tidak dipakai. Dari sudut pandang ketahanan nasional, makna terpenting langkah tersebut adalah …",
    opts: [
      "mengurangi ketergantungan pada energi fosil dan memperkuat ketahanan energi",
      "menunjukkan bahwa kantor tersebut memiliki anggaran yang sangat besar",
      "membebaskan kantor dari kewajiban membayar tagihan listrik selamanya",
      "menggantikan seluruh peran pembangkit listrik yang dikelola negara",
      "memenuhi syarat untuk memperoleh penghargaan kebersihan lingkungan"
    ],
    ans: 0,
    exp: "Penghematan dan pemanfaatan energi terbarukan mengurangi ketergantungan pada energi fosil yang terbatas dan sebagian masih diimpor. Kemandirian energi merupakan bagian dari ketahanan nasional di bidang ekonomi."
  },
  {
    id: "twk-bel-025", sub: "TWK", topic: "belanegara",
    q: "Ketika rantai pasok dunia terganggu, banyak negara kesulitan memperoleh alat kesehatan karena hampir seluruhnya diimpor. Belajar dari hal itu, kebijakan mengutamakan produk dalam negeri dalam belanja pemerintah terutama bertujuan …",
    opts: [
      "menutup pasar dalam negeri dari semua produk buatan negara lain",
      "menaikkan harga barang agar penerimaan pajak negara ikut bertambah",
      "membangun kemandirian industri nasional agar bangsa tidak mudah terguncang",
      "memastikan seluruh barang buatan dalam negeri dibeli tanpa menimbang mutunya",
      "mengurangi jumlah pelaku usaha agar persaingan menjadi lebih ringan"
    ],
    ans: 2,
    exp: "Mengutamakan produk dalam negeri menumbuhkan industri nasional dan mengurangi ketergantungan pada impor, sehingga memperkuat ketahanan ekonomi. Tujuannya bukan menutup diri atau mengabaikan mutu."
  },
  {
    id: "twk-bel-026", sub: "TWK", topic: "belanegara",
    q: "Di sebuah kecamatan perbatasan, warga lebih mudah membeli kebutuhan pokok dari negara tetangga dan lebih sering memakai mata uang asing. Pendekatan yang paling tepat untuk memperkuat kedaulatan di wilayah tersebut adalah …",
    opts: [
      "melarang warga berhubungan dengan penduduk negara tetangga",
      "memindahkan seluruh warga ke kecamatan lain yang lebih ramai",
      "membiarkannya karena merupakan pilihan ekonomi warga sendiri",
      "menambah pos penjagaan tanpa memperhatikan pemenuhan kebutuhan dasar warga",
      "membangun infrastruktur dan layanan dasar seiring penjagaan batas"
    ],
    ans: 4,
    exp: "Kedaulatan di perbatasan dijaga dengan memadukan pendekatan keamanan dan kesejahteraan. Warga yang kebutuhannya terpenuhi oleh negaranya sendiri menjadi garda depan penjaga wilayah."
  },
  {
    id: "twk-bel-027", sub: "TWK", topic: "belanegara",
    q: "Seorang nelayan melihat kapal berbendera asing menangkap ikan dengan pukat di perairan Indonesia. Tindakan nelayan yang paling tepat adalah …",
    opts: [
      "mengajak nelayan lain beramai-ramai mengepung dan merusak kapal asing tersebut",
      "mencatat posisi dan ciri kapal, lalu melaporkannya kepada aparat pengawas",
      "mendekati kapal itu untuk meminta bagian dari hasil tangkapannya",
      "membiarkannya karena laut pada dasarnya milik semua bangsa",
      "menunggu sampai kapal itu masuk pelabuhan sebelum berbuat sesuatu"
    ],
    ans: 1,
    exp: "Penangkapan ikan ilegal melanggar kedaulatan dan merugikan sumber daya nasional. Warga berperan dengan melapor kepada aparat berwenang; main hakim sendiri membahayakan diri dan menyalahi hukum."
  },
  {
    id: "twk-bel-028", sub: "TWK", topic: "belanegara",
    q: "Sebuah kelurahan berada di bantaran sungai yang hampir setiap tahun meluap. Langkah lurah yang paling mencerminkan kesiapsiagaan bencana adalah …",
    opts: [
      "menunggu peringatan resmi dari pemerintah kota sebelum melakukan langkah apa pun",
      "menyiapkan bantuan makanan setelah banjir benar-benar melanda permukiman",
      "meminta warga bersikap pasrah karena banjir merupakan peristiwa alam",
      "memetakan titik rawan, menetapkan jalur evakuasi, dan melatih warga sejak dini",
      "mengusulkan agar seluruh warga dipindahkan tanpa melalui musyawarah"
    ],
    ans: 3,
    exp: "Kesiapsiagaan dilakukan sebelum bencana: mengenali risiko, menyiapkan jalur dan tempat evakuasi, serta berlatih. Masyarakat yang siap menghadapi bencana lebih tangguh dan lebih cepat pulih."
  },
  {
    id: "twk-bel-029", sub: "TWK", topic: "belanegara",
    q: "Pakaian bekas impor ilegal membanjiri pasar dengan harga sangat murah sehingga banyak usaha konveksi rumahan tutup. Ancaman nonmiliter tersebut terutama berdimensi …",
    opts: ["ideologi", "ekonomi", "politik", "teknologi", "legislasi"],
    ans: 1,
    exp: "Penyelundupan barang merusak industri dalam negeri, menghilangkan lapangan kerja, dan mengurangi penerimaan negara, sehingga tergolong ancaman nonmiliter berdimensi ekonomi."
  },
  {
    id: "twk-bel-030", sub: "TWK", topic: "belanegara",
    q: "Pemerintah mengupayakan agar harga bahan bakar dan kebutuhan pokok di wilayah timur tidak jauh berbeda dari wilayah barat, antara lain melalui angkutan laut terjadwal. Kebijakan itu mewujudkan kepulauan Nusantara sebagai satu kesatuan …",
    opts: ["politik", "sosial budaya", "pertahanan dan keamanan", "ideologi", "ekonomi"],
    ans: 4,
    exp: "Wawasan Nusantara memandang kekayaan dan kegiatan ekonomi di seluruh wilayah sebagai milik bersama yang harus dinikmati secara merata. Pemerataan harga dan distribusi adalah perwujudan Nusantara sebagai satu kesatuan ekonomi."
  },
  {
    id: "twk-bel-031", sub: "TWK", topic: "belanegara",
    q: "Cara pandang bangsa Indonesia terhadap diri dan wilayahnya disebut Wawasan Nusantara, sedangkan Ketahanan Nasional adalah cara mewujudkan cita-cita bangsa dengan memanfaatkan kondisi wilayah itu. Hubungan keduanya yang paling tepat adalah …",
    opts: [
      "Wawasan Nusantara sebagai geopolitik dan Ketahanan Nasional sebagai geostrategi",
      "Wawasan Nusantara sebagai geostrategi dan Ketahanan Nasional sebagai geopolitik",
      "keduanya merupakan doktrin militer yang hanya berlaku pada masa perang",
      "Wawasan Nusantara menggantikan Ketahanan Nasional sejak masa reformasi",
      "keduanya merupakan nama lain dari politik luar negeri bebas aktif"
    ],
    ans: 0,
    exp: "Wawasan Nusantara adalah geopolitik Indonesia (cara pandang atas ruang hidup bangsa), sedangkan Ketahanan Nasional adalah geostrategi Indonesia (strategi mewujudkan tujuan nasional dengan memanfaatkan kondisi tersebut)."
  },
  {
    id: "twk-bel-032", sub: "TWK", topic: "belanegara",
    q: "Sejumlah akun anonim menyebarkan narasi dalam bahasa asing bahwa suatu pulau terluar bukan bagian dari Indonesia, lengkap dengan peta yang telah diubah. Tanggapan warganet yang paling tepat adalah …",
    opts: [
      "membalas dengan makian agar akun-akun itu berhenti mengunggah",
      "membagikan ulang unggahan itu disertai komentar yang menyatakan kemarahan",
      "mengabaikannya karena narasi semacam itu tidak mungkin berpengaruh",
      "tidak menyebarkannya, melaporkan akunnya, dan membagikan data dari sumber resmi",
      "meretas akun-akun tersebut bersama komunitas daring yang sepaham"
    ],
    ans: 3,
    exp: "Perang informasi dilawan dengan fakta. Membagikan ulang, sekalipun untuk mengecam, justru memperluas jangkauan narasi itu, sedangkan meretas adalah pelanggaran hukum."
  },
  {
    id: "twk-bel-033", sub: "TWK", topic: "belanegara",
    q: "Di sekolah, Rani mempelajari hak dan kewajiban warga negara, sistem pemerintahan, dan nilai-nilai Pancasila melalui mata pelajaran wajib. Kegiatan itu merupakan keikutsertaan dalam bela negara melalui …",
    opts: [
      "pelatihan dasar kemiliteran secara wajib",
      "pengabdian sebagai prajurit secara sukarela",
      "pendidikan kewarganegaraan",
      "pengabdian sesuai dengan profesi",
      "keanggotaan komponen cadangan"
    ],
    ans: 2,
    exp: "Keikutsertaan warga negara dalam bela negara diselenggarakan melalui pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI, dan pengabdian sesuai profesi. Belajar kewarganegaraan di sekolah termasuk yang pertama."
  },
  {
    id: "twk-bel-034", sub: "TWK", topic: "belanegara",
    q: "Pak Arif selalu menggunakan hak pilihnya, menaati peraturan lalu lintas meskipun tidak ada petugas, dan aktif dalam kepengurusan rukun warga. Nilai dasar bela negara yang paling menonjol dari perilakunya adalah …",
    opts: [
      "sadar berbangsa dan bernegara",
      "rela berkorban untuk bangsa dan negara",
      "memiliki kemampuan awal bela negara",
      "setia pada Pancasila sebagai ideologi negara",
      "cinta tanah air"
    ],
    ans: 0,
    exp: "Menjalankan hak dan kewajiban sebagai warga negara sesuai peraturan serta berpartisipasi aktif dalam organisasi kemasyarakatan merupakan ciri nilai sadar berbangsa dan bernegara."
  },
  {
    id: "twk-bel-035", sub: "TWK", topic: "belanegara",
    q: "Seorang penyuluh lapangan rutin berolahraga, menjaga pola makan, dan melatih ketahanan mentalnya agar selalu siap ditugaskan ke daerah yang sulit dijangkau. Nilai dasar bela negara yang paling tercermin adalah …",
    opts: [
      "cinta tanah air",
      "setia pada Pancasila sebagai ideologi negara",
      "sadar berbangsa dan bernegara",
      "rela berkorban untuk bangsa dan negara",
      "memiliki kemampuan awal bela negara"
    ],
    ans: 4,
    exp: "Kemampuan awal bela negara mencakup kesiapan psikis (disiplin, ulet, tangguh) dan kesiapan fisik (sehat, tangkas) yang menunjang pelaksanaan tugas. Menjaga kebugaran agar selalu siap bertugas adalah wujudnya."
  },
  {
    id: "twk-bel-036", sub: "TWK", topic: "belanegara",
    q: "Pusat data sebuah instansi layanan publik terkena serangan perangkat pemeras (ransomware) sehingga layanan lumpuh berhari-hari. Langkah pencegahan yang paling memperkuat ketahanan instansi terhadap serangan serupa adalah …",
    opts: [
      "mengganti seluruh komputer kantor dengan merek yang harganya lebih mahal",
      "membayar tebusan secepatnya setiap kali serangan semacam itu terjadi",
      "mencadangkan data berkala, memperbarui sistem, dan melatih kewaspadaan pegawai",
      "kembali memakai berkas kertas untuk semua jenis layanan kepada warga",
      "merahasiakan setiap serangan agar citra instansi di mata publik tetap baik"
    ],
    ans: 2,
    exp: "Ketahanan siber dibangun dengan cadangan data yang teruji, sistem yang selalu diperbarui, dan pegawai yang waspada. Membayar tebusan tidak menjamin data kembali dan justru mendorong serangan berikutnya."
  },

  /* ======================= NASIONALISME (12) ======================= */

  {
    id: "twk-nas-021", sub: "TWK", topic: "nasionalisme",
    q: "Di sebuah kota wisata, hampir semua papan nama toko dan petunjuk arah ditulis hanya dalam bahasa asing. Sikap berbahasa yang paling sejalan dengan jati diri bangsa adalah …",
    opts: [
      "mengganti semuanya dengan bahasa daerah agar wisatawan mengenal budaya setempat",
      "membiarkannya karena bahasa asing lebih bergengsi dan menarik bagi wisatawan",
      "melarang penggunaan bahasa asing dalam bentuk apa pun di ruang publik",
      "mengutamakan bahasa Indonesia dan menyertakan bahasa asing sebagai pendamping",
      "menyerahkan pilihan bahasa sepenuhnya kepada selera setiap pemilik toko"
    ],
    ans: 3,
    exp: "Bahasa Indonesia sebagai identitas nasional diutamakan di ruang publik, bahasa daerah dilestarikan, dan bahasa asing dikuasai. Bahasa lain boleh menyertai, tetapi tidak menggantikan bahasa negara."
  },
  {
    id: "twk-nas-022", sub: "TWK", topic: "nasionalisme",
    q: "Pada pembukaan sebuah seminar, lagu Indonesia Raya diperdengarkan. Beberapa peserta tetap duduk sambil memainkan ponsel. Sebagai peserta yang berada di dekat mereka, sikap Anda yang paling tepat adalah …",
    opts: [
      "ikut duduk agar tidak terlihat berbeda dari para peserta lain di sekitar Anda",
      "berdiri tegak dengan sikap hormat dan mengajak mereka dengan isyarat santun",
      "memotret mereka lalu mengunggahnya ke media sosial agar mendapat sanksi sosial",
      "menegur mereka dengan suara keras ketika lagu kebangsaan masih berkumandang",
      "keluar dari ruangan sampai lagu kebangsaan selesai diperdengarkan"
    ],
    ans: 1,
    exp: "Setiap orang yang hadir wajib berdiri tegak dengan sikap hormat ketika lagu kebangsaan diperdengarkan. Mengajak dengan santun menjaga kekhidmatan, sedangkan mempermalukan atau membentak justru merusaknya."
  },
  {
    id: "twk-nas-023", sub: "TWK", topic: "nasionalisme",
    q: "Sebuah usaha sablon menerima pesanan kaus bergambar lambang negara yang bentuknya diubah menjadi tokoh kartun untuk bahan lelucon. Sikap pemilik usaha yang paling tepat adalah …",
    opts: [
      "menolak mengubah lambang negara dan menawarkan desain lain kepada pemesan",
      "menerima pesanan karena kebebasan berkreasi tidak boleh dibatasi siapa pun",
      "menerima pesanan asalkan jumlah kaus yang dicetak tidak terlalu banyak",
      "menerima pesanan, tetapi tidak mencantumkan nama usahanya pada kaus itu",
      "menaikkan harga karena desain tersebut berisiko menimbulkan masalah"
    ],
    ans: 0,
    exp: "Lambang negara adalah simbol kedaulatan dan kehormatan negara sehingga tidak boleh diubah, dirusak, atau dipakai untuk merendahkan. Kreativitas tetap dapat disalurkan tanpa melecehkan simbol negara."
  },
  {
    id: "twk-nas-024", sub: "TWK", topic: "nasionalisme",
    q: "Di lingkungan Anda, warga yang berbeda agama akan merayakan hari besar keagamaannya, dan jalan di depan rumah ibadah diperkirakan padat. Wujud toleransi yang paling tepat adalah …",
    opts: [
      "ikut menjalankan ritual ibadah mereka sebagai tanda persaudaraan",
      "meminta perayaan dipindahkan ke tempat lain agar lalu lintas tidak terganggu",
      "menghormati perayaan itu dan ikut membantu mengatur parkir serta keamanan",
      "tidak keluar rumah sampai seluruh rangkaian perayaan selesai",
      "mengingatkan panitia agar waktu perayaan dipersingkat demi warga lain"
    ],
    ans: 2,
    exp: "Toleransi berarti menghormati dan memberi ruang bagi pemeluk agama lain untuk beribadah, tanpa harus ikut dalam ritualnya. Membantu kelancaran dan keamanan adalah bentuk kerukunan yang nyata."
  },
  {
    id: "twk-nas-025", sub: "TWK", topic: "nasionalisme",
    q: "Seorang kepala kantor memperhatikan bahwa pegawainya cenderung berkelompok menurut daerah asal sehingga kerja sama antarkelompok lemah. Kebijakan yang paling memperkuat persatuan di kantor itu adalah …",
    opts: [
      "menetapkan satu kelompok daerah sebagai pemimpin bagi kelompok lainnya",
      "melarang pegawai memakai bahasa daerah dalam keadaan apa pun di kantor",
      "memisahkan ruang kerja setiap kelompok agar tidak terjadi gesekan",
      "membiarkannya karena pengelompokan seperti itu terjadi secara alami",
      "membentuk tim lintas latar belakang dan menilai pegawai menurut kinerjanya"
    ],
    ans: 4,
    exp: "Integrasi tumbuh melalui kerja sama untuk tujuan bersama dan perlakuan yang adil. Tim yang membaurkan berbagai latar belakang serta penilaian berbasis kinerja mengikis sekat kedaerahan tanpa menghapus identitas."
  },
  {
    id: "twk-nas-026", sub: "TWK", topic: "nasionalisme",
    q: "Seorang perajin tenun di sebuah desa ingin usahanya berkembang di tengah derasnya produk luar negeri di pasar daring. Langkah yang paling mencerminkan sikap positif terhadap globalisasi adalah …",
    opts: [
      "berhenti menenun dan beralih menjual produk impor yang lebih laku",
      "memasarkan tenun lewat platform digital sambil menjaga mutu dan motif khasnya",
      "menolak berjualan secara daring karena dianggap merusak tradisi leluhur",
      "meniru motif dari negara lain agar produknya terlihat lebih modern",
      "menunggu pembeli datang ke desa seperti yang selama ini dilakukan"
    ],
    ans: 1,
    exp: "Globalisasi dihadapi dengan memanfaatkan peluangnya, seperti teknologi dan pasar yang lebih luas, tanpa melepaskan jati diri. Menutup diri atau meninggalkan kekhasan sendiri sama-sama merugikan."
  },
  {
    id: "twk-nas-027", sub: "TWK", topic: "nasionalisme",
    q: "Seorang warga kecewa karena halte di dekat rumahnya rusak dan lama tidak diperbaiki. Cara menyampaikan kekecewaan yang paling mencerminkan kecintaan kepada bangsa adalah …",
    opts: [
      "menulis di forum internasional bahwa negaranya tidak akan pernah bisa maju",
      "mencoret-coret halte tersebut sebagai bentuk protes kepada pemerintah",
      "diam saja karena mengkritik berarti tidak mencintai tanah air",
      "melaporkannya ke kanal pengaduan resmi disertai foto dan usulan perbaikan",
      "mengajak warga lain untuk tidak lagi membayar pajak dan retribusi"
    ],
    ans: 3,
    exp: "Kritik yang berdasar fakta dan disampaikan melalui saluran yang tepat adalah bentuk kepedulian warga negara. Merendahkan bangsa sendiri, merusak fasilitas, atau diam saja tidak memperbaiki keadaan."
  },
  {
    id: "twk-nas-028", sub: "TWK", topic: "nasionalisme",
    q: "Sebuah sanggar seni daerah kesulitan menarik minat remaja untuk belajar tari tradisional. Upaya pelestarian yang paling efektif tanpa menghilangkan nilai aslinya adalah …",
    opts: [
      "mengganti seluruh gerak dan musiknya dengan gaya populer dari luar negeri",
      "mewajibkan remaja ikut latihan dengan ancaman sanksi dari lembaga adat",
      "mengenalkannya lewat konten digital dan pentas kreatif tanpa mengubah pakemnya",
      "menutup sanggar bagi orang luar agar keaslian tarinya tetap terjaga",
      "menunggu sampai para remaja menyadari sendiri pentingnya tradisi"
    ],
    ans: 2,
    exp: "Budaya lestari bila diwariskan dengan cara yang dekat dengan generasi penerusnya. Kemasan boleh menyesuaikan zaman, tetapi nilai dan pakem intinya dijaga."
  },
  {
    id: "twk-nas-029", sub: "TWK", topic: "nasionalisme",
    q: "Warga di sejumlah daerah merasa pembangunan hanya terpusat di wilayah tertentu, sementara daerah mereka tertinggal. Keadaan itu dapat menghambat integrasi nasional terutama karena …",
    opts: [
      "menumbuhkan rasa diperlakukan tidak adil yang melemahkan ikatan kebangsaan",
      "mengurangi jumlah penduduk yang tinggal di daerah-daerah tertinggal",
      "membuat bahasa daerah semakin jarang digunakan oleh generasi muda",
      "menghilangkan perbedaan budaya di antara daerah yang satu dan yang lain",
      "meningkatkan persaingan yang sehat di antara pemerintah daerah"
    ],
    ans: 0,
    exp: "Kesenjangan pembangunan menimbulkan kecemburuan dan rasa ketidakadilan yang dapat mengikis rasa memiliki terhadap bangsa. Karena itu, pemerataan pembangunan menjadi syarat kukuhnya persatuan."
  },
  {
    id: "twk-nas-030", sub: "TWK", topic: "nasionalisme",
    q: "Para pemuda dalam Kongres Pemuda menyepakati bahasa persatuan yang berakar dari bahasa Melayu, bahasa pergaulan antarsuku, padahal bahasa itu bukan bahasa dengan penutur asli terbanyak. Nilai yang paling patut diteladani dari keputusan itu adalah …",
    opts: [
      "kelompok yang jumlah anggotanya paling besar berhak menentukan segala keputusan",
      "bahasa daerah harus ditinggalkan demi tercapainya kemajuan bangsa",
      "keputusan penting sebaiknya mengikuti kebiasaan bangsa-bangsa lain",
      "persatuan cukup diwujudkan dengan menyeragamkan seluruh budaya",
      "kepentingan bersama didahulukan tanpa memaksakan kehendak kelompok terbesar"
    ],
    ans: 4,
    exp: "Dipilihnya bahasa pergaulan yang dapat diterima semua suku, bukan bahasa kelompok terbesar, menunjukkan kebesaran jiwa mendahulukan persatuan. Bahasa persatuan tidak menghapus bahasa daerah."
  },
  {
    id: "twk-nas-031", sub: "TWK", topic: "nasionalisme",
    q: "Seorang pegawai yang baru ditempatkan di daerah lain menilai kebiasaan masyarakat setempat dengan ukuran budayanya sendiri dan menganggap kebiasaan itu lebih rendah. Sikap tersebut disebut …",
    opts: ["patriotisme", "etnosentrisme", "pluralisme", "sekularisme", "kosmopolitanisme"],
    ans: 1,
    exp: "Etnosentrisme adalah sikap menilai budaya lain dengan ukuran budaya sendiri dan menganggap budaya sendiri lebih unggul. Sikap ini menghambat pembauran dan bertentangan dengan semangat Bhinneka Tunggal Ika."
  },
  {
    id: "twk-nas-032", sub: "TWK", topic: "nasionalisme",
    q: "Perkelahian dua pemuda yang berbeda suku meluas menjadi ketegangan antarkampung. Langkah tokoh masyarakat yang paling tepat untuk memulihkan persatuan adalah …",
    opts: [
      "membela pemuda dari sukunya sendiri agar wibawanya di mata warga terjaga",
      "melarang warga kedua kampung saling berkunjung untuk waktu yang lama",
      "mempertemukan tokoh kedua kampung dan menyerahkan pelaku kepada proses hukum",
      "menyebarkan kronologi versi kampungnya sendiri di grup percakapan warga",
      "menunggu sampai ketegangan di antara kedua kampung mereda dengan sendirinya"
    ],
    ans: 2,
    exp: "Persoalan pribadi tidak boleh ditarik menjadi persoalan suku. Musyawarah antartokoh dan penegakan hukum bagi pelaku memutus rantai konflik sekaligus memulihkan kepercayaan."
  },

  /* ===================== BAHASA INDONESIA (12) ===================== */

  {
    id: "twk-bhs-019", sub: "TWK", topic: "bahasa",
    q: "<p>Banyak orang kini memperoleh berita pertama kali dari media sosial. Sayangnya, tidak semua informasi yang beredar di sana benar. Sebagian sengaja dibuat untuk menyesatkan, sebagian lagi keliru karena kecerobohan. Oleh sebab itu, kemampuan memeriksa kebenaran informasi menjadi keterampilan yang wajib dimiliki setiap pengguna internet.</p>Gagasan utama paragraf tersebut adalah …",
    opts: [
      "media sosial menjadi sumber berita pertama bagi banyak orang",
      "sebagian informasi di media sosial sengaja dibuat menyesatkan",
      "kecerobohan menjadi penyebab utama beredarnya informasi keliru",
      "pengguna internet sebaiknya berhenti membaca berita di media sosial",
      "pengguna internet perlu mampu memeriksa kebenaran informasi"
    ],
    ans: 4,
    exp: "Kalimat terakhir, yang diawali “oleh sebab itu”, merupakan simpulan sekaligus kalimat utama. Kalimat-kalimat sebelumnya mengantar pada gagasan bahwa kemampuan memeriksa informasi itu penting."
  },
  {
    id: "twk-bhs-020", sub: "TWK", topic: "bahasa",
    q: "<p>Perpustakaan keliling mengunjungi tiga desa di lereng gunung sebulan sekali. Sejak layanan itu berjalan, jumlah anak yang meminjam buku di ketiga desa terus bertambah. Para guru juga melaporkan bahwa murid-murid mereka lebih lancar membaca dibandingkan dengan tahun sebelumnya.</p>Simpulan yang paling tepat dari paragraf tersebut adalah …",
    opts: [
      "semua anak di pegunungan pasti gemar membaca bila ada perpustakaan",
      "perpustakaan keliling berdampak baik bagi minat baca anak di tiga desa itu",
      "guru di tiga desa tersebut tidak perlu lagi mengajarkan cara membaca",
      "perpustakaan keliling lebih bermanfaat daripada perpustakaan sekolah",
      "anak-anak di desa lain tidak memiliki minat baca yang memadai"
    ],
    ans: 1,
    exp: "Simpulan harus sebatas data: di tiga desa itu, peminjaman buku bertambah dan kelancaran membaca meningkat sejak ada perpustakaan keliling. Pilihan lain menggeneralisasi atau menyimpulkan hal yang tidak dibahas."
  },
  {
    id: "twk-bhs-021", sub: "TWK", topic: "bahasa", fixed: true,
    q: "<p>(1) Pasar tradisional di kota itu direvitalisasi tahun lalu. (2) Banyak warga kota gemar bersepeda pada akhir pekan. (3) Lorong-lorong pasar dilebarkan dan lantainya tidak lagi becek. (4) Pedagang kini menempati kios yang tertata menurut jenis dagangan. (5) Pengunjung pun mengaku lebih nyaman berbelanja di sana.</p>Kalimat yang tidak padu dalam paragraf tersebut adalah kalimat nomor …",
    opts: ["(1)", "(2)", "(3)", "(4)", "(5)"],
    ans: 1,
    exp: "Paragraf membahas hasil revitalisasi pasar tradisional. Kalimat (2) tentang kegemaran bersepeda tidak berkaitan dengan gagasan itu sehingga merusak kepaduan paragraf."
  },
  {
    id: "twk-bhs-022", sub: "TWK", topic: "bahasa",
    q: "<p>Selain membangun tanggul, pemerintah daerah menggiatkan <b>mitigasi</b> melalui penanaman pohon di hulu sungai dan pelatihan evakuasi bagi warga.</p>Makna kata bercetak tebal dalam kalimat tersebut adalah …",
    opts: [
      "upaya mengurangi risiko dan dampak bencana",
      "pemberian bantuan kepada para korban bencana",
      "pemindahan penduduk ke daerah yang lebih aman",
      "pembangunan kembali sarana yang telah rusak",
      "penetapan status darurat oleh pemerintah"
    ],
    ans: 0,
    exp: "Mitigasi adalah serangkaian upaya untuk mengurangi risiko dan dampak bencana, baik melalui pembangunan fisik maupun peningkatan kesiapan masyarakat."
  },
  {
    id: "twk-bhs-023", sub: "TWK", topic: "bahasa",
    q: "<p>Setetes darah Anda dapat menyelamatkan nyawa. Setiap hari rumah sakit membutuhkan banyak kantong darah, sedangkan persediaan sering kali tidak mencukupi. Donor darah aman, hanya memerlukan waktu singkat, dan bermanfaat bagi kesehatan pendonor. Mari luangkan waktu untuk mendonorkan darah di unit donor terdekat.</p>Tujuan penulis paragraf tersebut adalah …",
    opts: [
      "menceritakan pengalaman pribadi ketika mendonorkan darah",
      "menjelaskan tahapan pengolahan darah di rumah sakit",
      "mengkritik pengelolaan persediaan darah oleh rumah sakit",
      "mengajak pembaca untuk mendonorkan darah",
      "membandingkan jumlah pendonor di berbagai kota"
    ],
    ans: 3,
    exp: "Paragraf bersifat persuasif: penulis menyajikan alasan lalu menutup dengan ajakan “Mari luangkan waktu …”. Tujuannya mengajak pembaca mendonorkan darah."
  },
  {
    id: "twk-bhs-024", sub: "TWK", topic: "bahasa",
    q: "<p>Kantor kecamatan itu membuka layanan pada Sabtu pagi khusus untuk pengurusan dokumen kependudukan. Layanan tersebut ditujukan bagi warga yang bekerja pada hari kerja. Pemohon cukup membawa dokumen asli dan mengambil nomor antrean sebelum pukul sepuluh. Dokumen yang sudah lengkap diselesaikan pada hari yang sama.</p>Pernyataan yang sesuai dengan isi paragraf tersebut adalah …",
    opts: [
      "Semua jenis layanan kecamatan dibuka pada hari Sabtu.",
      "Layanan Sabtu ditujukan bagi warga yang tidak bekerja.",
      "Permohonan yang berkasnya lengkap selesai pada hari itu juga.",
      "Nomor antrean dapat diambil kapan saja selama kantor masih buka.",
      "Pemohon cukup membawa salinan dokumen tanpa aslinya."
    ],
    ans: 2,
    exp: "Kalimat terakhir menyatakan dokumen yang lengkap diselesaikan pada hari yang sama. Pilihan lain bertentangan dengan isi paragraf: layanan hanya untuk dokumen kependudukan, bagi warga yang bekerja, dengan dokumen asli, dan antrean sebelum pukul sepuluh."
  },
  {
    id: "twk-bhs-025", sub: "TWK", topic: "bahasa",
    q: "<p>Sampah organik rumah tangga sebenarnya mudah diolah. Sisa sayur dan buah cukup dimasukkan ke dalam wadah tertutup dan dicampur dengan tanah. Dalam beberapa minggu, campuran itu berubah menjadi kompos. …</p>Kalimat yang paling tepat untuk melengkapi bagian akhir paragraf tersebut adalah …",
    opts: [
      "Sampah plastik memerlukan waktu ratusan tahun untuk terurai.",
      "Harga sayur dan buah di pasar cenderung naik menjelang hari raya.",
      "Truk pengangkut sampah datang dua kali dalam sepekan.",
      "Kompos tersebut dapat dipakai untuk menyuburkan tanaman di pekarangan.",
      "Banyak rumah tangga belum memiliki tempat sampah yang tertutup."
    ],
    ans: 3,
    exp: "Kalimat penutup harus melanjutkan gagasan terakhir, yaitu kompos hasil olahan. Kalimat tentang pemanfaatan kompos menjaga kepaduan, sedangkan pilihan lain beralih topik."
  },
  {
    id: "twk-bhs-026", sub: "TWK", topic: "bahasa",
    q: "Di antara kalimat berikut, yang termasuk kalimat efektif adalah …",
    opts: [
      "Meskipun hujan turun, tetapi pertandingan tetap dilanjutkan.",
      "Acara itu ditunda disebabkan karena pembicara berhalangan hadir.",
      "Kedua tim itu saling bantu-membantu menyelesaikan laporan.",
      "Meskipun hujan turun, pertandingan tetap dilanjutkan.",
      "Banyak pegawai-pegawai yang mengikuti pelatihan itu."
    ],
    ans: 3,
    exp: "Kalimat efektif tidak memakai kata yang mubazir. “Meskipun … tetapi”, “disebabkan karena”, “saling bantu-membantu”, dan “banyak pegawai-pegawai” mengandung penggandaan makna."
  },
  {
    id: "twk-bhs-027", sub: "TWK", topic: "bahasa",
    q: "Penulisan nama, gelar, dan tanda baca yang tepat terdapat pada kalimat …",
    opts: [
      "Rapat itu dipimpin oleh Ir. Budi Santoso, M.T.",
      "Rapat itu dipimpin oleh Ir Budi Santoso MT.",
      "Rapat itu dipimpin oleh Ir. Budi Santoso M.T.",
      "Rapat itu dipimpin oleh Ir Budi Santoso, M.T.",
      "Rapat itu dipimpin oleh Ir. Budi Santoso, MT."
    ],
    ans: 0,
    exp: "Singkatan gelar diikuti tanda titik pada setiap unsurnya (Ir., M.T.), dan tanda koma dipakai di antara nama orang dan gelar akademik yang mengikutinya."
  },
  {
    id: "twk-bhs-028", sub: "TWK", topic: "bahasa",
    q: "Penulisan gabungan kata dan bentuk terikat yang tepat terdapat pada kalimat …",
    opts: [
      "Kerjasama antar instansi perlu terus ditingkatkan.",
      "Kerja sama antar-instansi perlu terus ditingkatkan.",
      "Kerjasama antarinstansi perlu terus ditingkatkan.",
      "Kerja-sama antar instansi perlu terus ditingkatkan.",
      "Kerja sama antarinstansi perlu terus ditingkatkan."
    ],
    ans: 4,
    exp: "Gabungan kata “kerja sama” ditulis terpisah, sedangkan bentuk terikat “antar-” ditulis serangkai dengan kata yang mengikutinya (antarinstansi). Tanda hubung hanya dipakai bila kata berikutnya berawal huruf kapital atau berupa singkatan."
  },
  {
    id: "twk-bhs-029", sub: "TWK", topic: "bahasa",
    q: "Kata penghubung yang tepat untuk melengkapi kalimat “Kegiatan itu bukan diselenggarakan oleh dinas pendidikan, … oleh dinas kebudayaan.” adalah …",
    opts: ["tetapi", "sedangkan", "melainkan", "padahal", "bahkan"],
    ans: 2,
    exp: "Pasangan konjungsi korelatif yang baku adalah “bukan … melainkan …” dan “tidak … tetapi …”. Karena kalimat memakai “bukan”, pasangannya adalah “melainkan”."
  },
  {
    id: "twk-bhs-030", sub: "TWK", topic: "bahasa",
    q: "Kalimat berikut yang strukturnya baku adalah …",
    opts: [
      "Masalah itu kami akan bahas dalam rapat besok.",
      "Masalah itu akan kami bahas dalam rapat besok.",
      "Masalah itu akan dibahas oleh kami dalam rapat besok.",
      "Masalah itu kami akan membahasnya dalam rapat besok.",
      "Kami akan bahas masalah itu dalam rapat besok."
    ],
    ans: 1,
    exp: "Pada kalimat pasif berpelaku orang pertama atau kedua, kata keterangan seperti “akan” diletakkan di depan pelaku dan pelaku langsung diikuti kata kerja tanpa awalan: “akan kami bahas”. Bentuk aktif yang baku adalah “Kami akan membahas …”."
  },

  /* ============ EMPAT KONSENSUS: NKRI DAN BHINNEKA TUNGGAL IKA (12) ============ */

  {
    id: "twk-pil-023", sub: "TWK", topic: "pilar",
    q: "Pasal 18 UUD NRI Tahun 1945 memakai rumusan bahwa Negara Kesatuan Republik Indonesia “dibagi atas” daerah-daerah provinsi, bukan “terdiri atas” provinsi-provinsi. Makna pilihan rumusan tersebut adalah …",
    opts: [
      "setiap provinsi memiliki kedaulatan sendiri yang kemudian digabungkan menjadi kedaulatan negara",
      "provinsi berdiri lebih dahulu lalu bersepakat membentuk negara",
      "kedaulatan tetap satu di tangan negara, sedangkan daerah dibentuk dan diberi kewenangan oleh negara",
      "pemerintah pusat tidak boleh mencampuri urusan yang sudah diserahkan kepada daerah",
      "jumlah provinsi tidak dapat ditambah atau dikurangi lagi"
    ],
    ans: 2,
    exp: "Rumusan “dibagi atas” menegaskan bentuk negara kesatuan: negara lebih dahulu ada dan kedaulatannya tidak terbagi, lalu wilayahnya dibagi menjadi daerah otonom. Rumusan “terdiri atas” lazim dipakai negara serikat, yang negara bagiannya memiliki kedaulatan asal."
  },
  {
    id: "twk-pil-024", sub: "TWK", topic: "pilar",
    q: "Di antara urusan pemerintahan berikut, yang dapat diserahkan kepada daerah karena <b>bukan</b> urusan pemerintahan absolut adalah …",
    opts: ["politik luar negeri", "pertahanan", "yustisi", "pendidikan", "moneter dan fiskal nasional"],
    ans: 3,
    exp: "Urusan pemerintahan absolut yang sepenuhnya dipegang pemerintah pusat meliputi politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Pendidikan termasuk urusan konkuren yang dibagi antara pusat, provinsi, dan kabupaten/kota."
  },
  {
    id: "twk-pil-025", sub: "TWK", topic: "pilar",
    q: "Sebuah kabupaten berencana memungut biaya atas setiap barang yang masuk dari kabupaten lain untuk melindungi produk lokalnya. Dari sudut pandang Negara Kesatuan Republik Indonesia, rencana tersebut tidak tepat karena …",
    opts: [
      "kabupaten tidak berwenang memungut pajak dan retribusi apa pun",
      "seluruh wilayah Indonesia merupakan satu kesatuan ekonomi sehingga daerah tidak boleh menghambat arus barang antardaerah",
      "perlindungan produk lokal sepenuhnya merupakan urusan pemerintah provinsi",
      "otonomi daerah hanya berlaku untuk urusan pendidikan dan kesehatan",
      "setiap pungutan daerah harus disetujui lebih dahulu oleh kabupaten tetangga"
    ],
    ans: 1,
    exp: "Dalam negara kesatuan, wilayah nasional adalah satu pasar. Daerah boleh memungut pajak dan retribusi yang diatur undang-undang, tetapi peraturan daerah dilarang menghambat lalu lintas barang dan jasa antardaerah."
  },
  {
    id: "twk-pil-026", sub: "TWK", topic: "pilar",
    q: "Negara mengakui Daerah Istimewa Yogyakarta, Aceh, dan provinsi-provinsi di Papua dengan pengaturan yang berbeda dari daerah lain. Pernyataan yang tepat mengenai hal itu adalah …",
    opts: [
      "daerah-daerah tersebut berstatus negara bagian dengan undang-undang dasar sendiri",
      "pengaturan itu bertentangan dengan bentuk negara kesatuan sehingga bersifat sementara",
      "daerah-daerah tersebut bebas dari pengawasan pemerintah pusat",
      "kekhususan itu membolehkan daerah menjalankan politik luar negeri sendiri",
      "kekhususan dan keistimewaan itu diakui konstitusi dan tetap berada dalam kerangka negara kesatuan"
    ],
    ans: 4,
    exp: "Pasal 18B ayat (1) UUD NRI Tahun 1945 menyatakan negara mengakui dan menghormati satuan pemerintahan daerah yang bersifat khusus atau istimewa yang diatur dengan undang-undang. Kekhususan itu merupakan penghormatan atas keragaman daerah, bukan pemisahan dari negara kesatuan."
  },
  {
    id: "twk-pil-027", sub: "TWK", topic: "pilar",
    q: "Pada 1950 negara-negara bagian Republik Indonesia Serikat melebur kembali menjadi Negara Kesatuan Republik Indonesia, antara lain didorong oleh Mosi Integral Natsir. Peristiwa itu menunjukkan bahwa …",
    opts: [
      "bentuk negara kesatuan merupakan kehendak rakyat, sedangkan bentuk serikat dipandang tidak sesuai dengan cita-cita proklamasi",
      "bentuk negara serikat gagal karena tidak diakui oleh dunia internasional",
      "negara kesatuan dibentuk atas permintaan Belanda dalam Konferensi Meja Bundar",
      "perubahan bentuk negara dilakukan melalui pemilihan umum pertama",
      "sejak saat itu daerah tidak lagi memiliki pemerintahan sendiri"
    ],
    ans: 0,
    exp: "Bentuk serikat hasil Konferensi Meja Bundar hanya bertahan beberapa bulan. Desakan rakyat di berbagai negara bagian dan Mosi Integral Natsir di parlemen mendorong kembalinya bentuk negara kesatuan pada 17 Agustus 1950."
  },
  {
    id: "twk-pil-028", sub: "TWK", topic: "pilar",
    q: "Pasal 1 ayat (1) UUD NRI Tahun 1945 berbunyi “Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.” Kata “kesatuan” dan “republik” dalam rumusan itu masing-masing menunjuk pada …",
    opts: [
      "bentuk pemerintahan dan sistem pemerintahan",
      "sistem pemerintahan dan bentuk negara",
      "bentuk negara dan bentuk pemerintahan",
      "bentuk kedaulatan dan bentuk negara",
      "sistem politik dan sistem hukum"
    ],
    ans: 2,
    exp: "Kesatuan adalah bentuk negara (lawannya serikat), sedangkan republik adalah bentuk pemerintahan (lawannya monarki). Adapun sistem pemerintahan Indonesia adalah presidensial."
  },
  {
    id: "twk-pil-029", sub: "TWK", topic: "pilar",
    q: "Semboyan Bhinneka Tunggal Ika diambil dari …",
    opts: [
      "Kakawin Nagarakretagama karya Mpu Prapanca",
      "Kakawin Sutasoma karya Mpu Tantular",
      "Kakawin Arjunawiwaha karya Mpu Kanwa",
      "Kakawin Bharatayuddha karya Mpu Sedah dan Mpu Panuluh",
      "Kitab Pararaton"
    ],
    ans: 1,
    exp: "Frasa itu berasal dari Kakawin Sutasoma yang ditulis Mpu Tantular pada masa Majapahit. Dalam naskah aslinya frasa tersebut menggambarkan kerukunan pemeluk Siwa dan Buddha, lalu dimaknai lebih luas sebagai persatuan bangsa yang majemuk."
  },
  {
    id: "twk-pil-030", sub: "TWK", topic: "pilar",
    q: "Dalam Kakawin Sutasoma, frasa Bhinneka Tunggal Ika dilanjutkan dengan “tan hana dharma mangrwa”. Makna lanjutan tersebut adalah …",
    opts: [
      "tidak ada bangsa yang lebih tinggi daripada bangsa lain",
      "tidak ada kekuasaan tanpa persatuan",
      "tidak ada perbedaan di antara manusia",
      "tidak ada kebenaran yang mendua",
      "tidak ada kemenangan tanpa pengorbanan"
    ],
    ans: 3,
    exp: "“Tan hana dharma mangrwa” berarti tidak ada kebenaran (darma) yang mendua. Maknanya, jalan keyakinan boleh berbeda tetapi kebenaran yang dituju satu, sehingga perbedaan tidak menjadi alasan untuk terpecah."
  },
  {
    id: "twk-pil-031", sub: "TWK", topic: "pilar",
    q: "Sebuah instansi di ibu kota provinsi mewajibkan seluruh pegawai mengenakan pakaian adat setempat setiap Kamis. Beberapa pegawai yang berasal dari daerah lain menyampaikan keinginan untuk sesekali mengenakan pakaian adat daerahnya. Kebijakan pimpinan yang paling selaras dengan semangat Bhinneka Tunggal Ika adalah …",
    opts: [
      "mempertahankan kewajiban pakaian adat setempat karena pendatang harus menyesuaikan diri sepenuhnya",
      "menghapus hari berpakaian adat agar tidak ada yang merasa dibedakan",
      "mewajibkan seragam dinas yang sama setiap hari supaya semua pegawai tampak serupa",
      "membebaskan pegawai dari daerah lain dari ketentuan itu dan meminta mereka memakai pakaian biasa",
      "tetap mengadakan hari berpakaian adat dan membolehkan pegawai mengenakan pakaian adat daerah mana pun di Indonesia"
    ],
    ans: 4,
    exp: "Bhinneka Tunggal Ika bukan penyeragaman dan bukan pula penghapusan identitas. Memberi ruang bagi ragam pakaian adat merawat budaya setempat sekaligus menghargai budaya daerah lain."
  },
  {
    id: "twk-pil-032", sub: "TWK", topic: "pilar",
    q: "Saat menyusun daftar peserta musyawarah perencanaan pembangunan desa, kepala desa menyadari bahwa kelompok warga pendatang dan pemeluk agama minoritas selama ini tidak pernah diundang. Langkah yang paling mencerminkan Bhinneka Tunggal Ika adalah …",
    opts: [
      "mengundang perwakilan semua kelompok warga agar usulan mereka ikut dipertimbangkan",
      "tetap mengundang tokoh kelompok mayoritas saja karena merekalah yang paling memahami desa",
      "menyelenggarakan musyawarah terpisah bagi kelompok minoritas dengan agenda yang berbeda",
      "meminta kelompok minoritas menitipkan usulan kepada warga mayoritas",
      "menunda musyawarah sampai jumlah setiap kelompok warga seimbang"
    ],
    ans: 0,
    exp: "Persatuan dalam keberagaman menuntut setiap kelompok diperlakukan setara dan dilibatkan dalam keputusan bersama. Memisahkan atau mewakilkan suara kelompok kecil justru mempertahankan sekat."
  },
  {
    id: "twk-pil-033", sub: "TWK", topic: "pilar",
    q: "Negara menetapkan bahasa Indonesia sebagai bahasa pengantar pendidikan nasional, tetapi juga mendukung pengajaran dan pelestarian bahasa daerah. Kebijakan tersebut menunjukkan bahwa …",
    opts: [
      "bahasa daerah berkedudukan lebih tinggi daripada bahasa Indonesia di wilayahnya",
      "bahasa Indonesia hanya dipakai untuk urusan pemerintahan pusat",
      "keragaman budaya dipelihara sebagai kekayaan nasional dalam bingkai persatuan",
      "setiap daerah bebas menetapkan bahasa resmi negara sendiri",
      "bahasa daerah perlahan akan digantikan oleh bahasa Indonesia"
    ],
    ans: 2,
    exp: "Pasal 32 ayat (2) UUD NRI Tahun 1945 menyatakan negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional, sedangkan Pasal 36 menetapkan bahasa Indonesia sebagai bahasa negara. Yang satu merawat keragaman, yang lain mempersatukan."
  },
  {
    id: "twk-pil-034", sub: "TWK", topic: "pilar",
    q: "Menjelang pemilihan kepala daerah, sebuah tim kampanye menyebarkan pesan agar warga tidak memilih calon tertentu semata-mata karena suku dan agamanya. Praktik tersebut bertentangan dengan Bhinneka Tunggal Ika karena …",
    opts: [
      "kampanye seharusnya hanya dilakukan oleh calon, bukan oleh tim",
      "menjadikan perbedaan identitas sebagai alat untuk memecah belah warga",
      "warga tidak boleh mempertimbangkan latar belakang calon sama sekali",
      "pemilihan kepala daerah seharusnya ditentukan melalui musyawarah tokoh adat",
      "perbedaan suku dan agama sebaiknya tidak dibicarakan di ruang publik"
    ],
    ans: 1,
    exp: "Bhinneka Tunggal Ika menempatkan perbedaan suku dan agama sebagai kekayaan yang dipersatukan. Memakai identitas untuk menjatuhkan lawan mengubah perbedaan itu menjadi sumber permusuhan dan mengancam persatuan."
  }

]);
