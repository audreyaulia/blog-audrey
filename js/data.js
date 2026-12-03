/* ==========================================================================
   DATA PORTOFOLIO KEWARGANEGARAAN — AUDREY AULIA SAVA
   ==========================================================================
   File ini dirancang agar Anda mudah mengedit atau menambahkan:
   1. PERTEMUAN_DATA : Topik materi perkuliahan beserta ringkasan & refleksi
   2. KARYA_DATA     : 4 kategori tugas pada bagian Showcase Karya
                       (Proposal, Podcast, Makalah, Infografis)

   CARA MENAMBAH MATERI BARU:
   Salin salah satu blok { ... } di dalam PERTEMUAN_DATA, tempel sebelum
   tanda ], lalu ubah nomor, judul, ringkasan, dan refleksi.

   CARA MENGISI SHOWCASE KARYA:
   Ubah judul, periode, deskripsi, detailLengkap, ganti thumbnail jika perlu,
   dan isi tautan dengan link Google Drive / YouTube / Canva / PDF Anda.
   ========================================================================== */

const PERTEMUAN_DATA = [
  {
    nomor: "01",
    judul: "Negara, Hukum, dan Rakyat",
    ringkasan:
      "Membahas hubungan antara negara, hukum, dan rakyat sebagai segitiga kekuasaan dalam memandang fenomena kenegaraan. Ketiganya saling berkaitan untuk mewujudkan tata kelola pemerintahan yang baik (good governance).",
    refleksi:
      "Saya memahami bahwa negara tidak berjalan sendiri—dibutuhkan aturan hukum yang jelas serta partisipasi rakyat agar kehidupan bernegara tetap adil dan seimbang."
  },
  {
    nomor: "02",
    judul: "Negara dan Kekuasaan",
    ringkasan:
      "Mengulas pengertian negara, unsur-unsur pembentuk negara, bentuk negara, serta bagaimana kekuasaan lahir dan dijalankan secara sah melalui legitimasi konstitusi.",
    refleksi:
      "Kekuasaan negara perlu selalu dikawal dan diarahkan untuk kepentingan bersama, bukan semata-mata kepentingan pihak tertentu."
  },
  {
    nomor: "03",
    judul: "Rule of Law dan Konstitusi",
    ringkasan:
      "Mempelajari prinsip kedaulatan hukum (Rule of Law) di mana hukum menjadi landasan tertinggi di atas kekuasaan, serta peran konstitusi dalam membatasi kekuasaan dan melindungi warga negara.",
    refleksi:
      "Dengan adanya Rule of Law dan konstitusi, setiap orang memiliki kedudukan yang sama di hadapan hukum sehingga keadilan dapat ditegakkan."
  },
  {
    nomor: "04",
    judul: "Demokrasi",
    ringkasan:
      "Membahas prinsip kedaulatan rakyat yang memberi ruang bagi warga negara untuk berpartisipasi, menyampaikan pendapat, dan mengawasi jalannya kebijakan pemerintah secara bertanggung jawab.",
    refleksi:
      "Demokrasi bukan hanya soal pemilu, tetapi juga bagaimana kita ikut peduli, kritis, dan tetap saling menghargai pendapat dalam kehidupan sehari-hari."
  },
  {
    nomor: "05",
    judul: "Hak Asasi Manusia (HAM)",
    ringkasan:
      "Mengkaji hak-hak dasar yang melekat pada setiap individu sejak lahir serta bagaimana perlindungan HAM tumbuh dari perpaduan prinsip Rule of Law dan demokrasi.",
    refleksi:
      "Memahami HAM mengingatkan saya bahwa kebebasan setiap orang selalu diiringi kewajiban untuk menghormati hak orang lain."
  },
  {
    nomor: "06",
    judul: "Multikulturalisme",
    ringkasan:
      "Menguraikan makna keberagaman budaya, identitas, dan pandangan hidup dalam masyarakat majemuk, serta pentingnya sikap inklusif untuk menjaga persatuan.",
    refleksi:
      "Keberagaman adalah kekayaan bersama. Sikap saling menghargai dan terbuka terhadap perbedaan menjadi kunci agar masyarakat tetap harmonis."
  }

  /* ========================================================================
     TEMPLATE MATERI BARU
     Salin blok di bawah ini (tanpa tanda komentar) jika ingin menambah topik:

  ,
  {
    nomor: "07",
    judul: "Judul Materi Baru",
    ringkasan: "Tuliskan ringkasan singkat materi di sini.",
    refleksi: "Tuliskan refleksi atau pemahaman pribadi Anda di sini."
  }
     ======================================================================== */
];

const KARYA_DATA = [
  {
    judul: "Proposal Penelitian",
    kategori: "Proposal",
    tipe: "pdf",
    periode: "PDF · 8 Halaman",
    thumbnail: "assets/images/thumb-proposal.png",
    thumbnailFit: "contain",
    deskripsi:
      "Analisis Fenomena Pembakaran Hutan terhadap Hak Warga Negara atas Lingkungan Hidup yang Sehat — memuat BAB I Pendahuluan, landasan teori, tinjauan pustaka, rumusan masalah, metode penelitian, dan daftar pustaka.",
    detailLengkap:
      "Proposal penelitian kelompok mata kuliah Kewarganegaraan yang mengkaji pembakaran hutan dan lahan melalui perspektif hubungan negara, hukum, dan hak warga negara atas lingkungan hidup yang sehat (Pasal 28H ayat (1) UUD 1945 & UU No. 32 Tahun 2009).",
    tautan: "assets/docs/proposal-penelitian.pdf"
  },
  {
    judul: "Podcast",
    kategori: "Podcast",
    tipe: "youtube",
    periode: "YouTube · Wawancara",
    thumbnail: "https://i.ytimg.com/vi/oVwMQmJey2Y/maxresdefault.jpg",
    thumbnailFallback: "https://i.ytimg.com/vi/oVwMQmJey2Y/hqdefault.jpg",
    thumbnailOffline: "assets/images/karya-podcast.svg",
    deskripsi:
      "Diskusi podcast wawancara bersama Bapak Carolino Benedicto, S.Pd., M.Kom. mengenai fenomena pembakaran hutan, dampaknya bagi masyarakat, tanggung jawab pemerintah, dan tantangan penegakan hukum.",
    detailLengkap:
      "Wawancara mendalam dalam format video podcast YouTube sebagai bagian dari pengumpulan data riset lapangan mata kuliah Kewarganegaraan.",
    tautan: "https://youtu.be/oVwMQmJey2Y?si=SVymP2hHL4SjSR9y"
  },
  {
    judul: "Makalah Penelitian",
    kategori: "Makalah",
    tipe: "pdf",
    periode: "PDF · 20 Halaman",
    thumbnail: "assets/images/thumb-makalah.png",
    thumbnailFit: "contain",
    deskripsi:
      "Laporan akhir lengkap Analisis Fenomena Pembakaran Hutan terhadap Hak Warga Negara atas Lingkungan Hidup yang Sehat — mencakup BAB I–III, hasil wawancara tiga narasumber, analisis data, refleksi kritis, dan lampiran.",
    detailLengkap:
      "Laporan akhir penelitian yang memaparkan temuan wawancara bersama Bapak Carolino Benedicto, S.Pd., M.Kom. serta dua narasumber dari Kalimantan, analisis dampak terhadap hak warga negara, tanggung jawab negara, penegakan hukum, serta kontribusi mahasiswa Sistem Informasi.",
    tautan: "assets/docs/makalah-penelitian.pdf"
  },
  {
    judul: "Infografis",
    kategori: "Infografis",
    tipe: "pdf",
    periode: "PDF · Poster Infografis",
    thumbnail: "assets/images/thumb-infografis.png",
    thumbnailPosition: "top",
    deskripsi:
      "Ringkasan visual hasil penelitian fenomena pembakaran hutan: latar belakang, data highlight Polri 2026, tujuan & metode penelitian, hasil wawancara, pembahasan, kesimpulan, serta kontribusi mahasiswa.",
    detailLengkap:
      "Ringkasan visual penelitian kelompok mengenai fenomena pembakaran hutan dan kaitannya dengan hak warga negara atas lingkungan hidup yang sehat, mulai dari latar belakang, data karhutla, hasil wawancara, hingga kesimpulan.",
    tautan: "assets/docs/infografis.pdf"
  }
];
