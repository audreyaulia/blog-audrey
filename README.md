# Portofolio Kewarganegaraan — Audrey Aulia Sava

Website blog portofolio mahasiswa untuk mendokumentasikan perjalanan pembelajaran mata kuliah **Kewarganegaraan** selama satu semester (Program Studi Sistem Informasi, Angkatan 2025).

## Struktur Folder

```text
Blog PKN/
├── index.html          # Halaman utama (Hero, Profil, Refleksi Keseluruhan)
├── css/
│   └── style.css       # Desain, palet warna, tipografi, dan tata letak responsif
├── js/
│   ├── data.js         # Data Pertemuan Mingguan & Showcase Karya (mudah diedit)
│   └── main.js         # Interaksi accordion, filter karya, navigasi, & modal
└── assets/
    └── images/         # Folder foto profil & thumbnail karya
```

## Cara Mengedit Konten

1. **Mengganti Foto Profil**
   - Simpan foto Anda ke folder `assets/images/` (misalnya `foto-profil.jpg`).
   - Buka `index.html`, cari bagian `BAGIAN 1: PROFIL`, lalu ganti `src="assets/images/profil-placeholder.svg"` menjadi `src="assets/images/foto-profil.jpg"`.

2. **Menambah Catatan Pertemuan Mingguan**
   - Buka `js/data.js`, tambahkan blok objek baru di dalam `PERTEMUAN_DATA` (template sudah tersedia di bagian bawah array).

3. **Menambah atau Mengedit Showcase Karya**
   - Buka `js/data.js`, edit atau tambahkan objek pada `KARYA_DATA`.
   - Ganti `thumbnail` dengan file gambar/tangkapan layar karya Anda di `assets/images/`.
   - Isi `tautan` dengan URL hasil karya (Google Drive, YouTube, Spotify, Canva, atau file PDF lokal). Jika masih `"#"`, tombol akan membuka modal pratinjau detail.

4. **Mengisi Refleksi Keseluruhan**
   - Buka `index.html`, cari bagian `BAGIAN 4: REFLEKSI KESELURUHAN`, lalu ubah paragraf di dalam `<article class="refleksi-essay">`.
