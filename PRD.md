# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Gesture-Based Drag & Drop Toolbar Challenge

### (Pembelajaran Microsoft Word Kelas 10 TKJ)

---

## 1. Latar Belakang

Pembelajaran Microsoft Word di SMK sering masih bersifat konvensional dan kurang interaktif. Siswa cenderung cepat bosan jika hanya diberikan materi dan latihan soal.

Dengan memanfaatkan teknologi **computer vision (kamera + gesture tangan)**, pembelajaran dapat dibuat lebih menarik, interaktif, dan sesuai dengan perkembangan teknologi industri.

Game ini dirancang sebagai media pembelajaran berbasis interaksi tangan untuk membantu siswa memahami fungsi toolbar Microsoft Word.

---

## 2. Tujuan Produk

* Meningkatkan pemahaman siswa terhadap fungsi toolbar Microsoft Word
* Meningkatkan keterlibatan dan keaktifan siswa dalam pembelajaran
* Mengintegrasikan teknologi AI sederhana (hand tracking) dalam pembelajaran
* Melatih koordinasi motorik dan logika siswa

---

## 3. Target Pengguna

* Utama: Siswa kelas 10 TKJ
* Sekunder: Guru informatika

---

## 4. Konsep Produk

Game edukasi berbasis kamera di mana siswa menggunakan **gesture tangan (tanpa mouse)** untuk melakukan drag & drop ikon toolbar Microsoft Word ke fungsi yang sesuai.

---

## 5. Gameplay

### 5.1 Mekanisme Utama

1. Kamera aktif dan mendeteksi tangan pengguna
2. Posisi jari telunjuk digunakan sebagai **cursor**
3. Gesture “pinch” (jepit ibu jari + telunjuk) digunakan sebagai **klik**
4. Pemain:

   * Mengarahkan tangan ke ikon toolbar
   * Melakukan pinch untuk mengambil ikon
   * Menggeser ke deskripsi
   * Melepaskan untuk menjawab

---

### 5.2 Aturan Permainan

* Setiap ikon harus dipasangkan dengan fungsi yang benar
* Jawaban benar → skor bertambah
* Jawaban salah → skor berkurang
* Permainan dibatasi waktu

---

### 5.3 Mode Permainan

1. **Mode Latihan**

   * Tanpa timer
   * Ada bantuan

2. **Mode Standar**

   * Timer aktif
   * 10 soal

3. **Mode Challenge**

   * Timer cepat
   * Tanpa bantuan
   * Skor tinggi

---

## 6. Fitur Utama

### 6.1 Hand Tracking (Fitur Inti)

* Deteksi tangan real-time
* Tracking jari telunjuk
* Deteksi gesture pinch

---

### 6.2 Gesture Control

* Gerakan tangan → menggerakkan cursor
* Pinch → klik & drag
* Release → drop

---

### 6.3 Drag & Drop System

* Ikon toolbar dapat dipindahkan
* Snap ke posisi jawaban
* Validasi otomatis

---

### 6.4 Feedback Interaktif

* Benar: warna hijau + suara
* Salah: warna merah + suara
* Animasi sederhana

---

### 6.5 Sistem Skor

* +10 poin benar
* -5 poin salah
* Bonus waktu

---

### 6.6 Timer

* Countdown timer
* Menambah tantangan

---

## 7. Konten Materi (Microsoft Word)

Contoh toolbar yang digunakan:

* Bold
* Italic
* Underline
* Save
* Insert Picture
* Copy
* Paste
* Align Text
* Font Size

---

## 8. Teknologi yang Digunakan

### 8.1 Bahasa Pemrograman

* Python

### 8.2 Library

* OpenCV → akses kamera
* MediaPipe → deteksi tangan
* Pygame → tampilan game

---

## 9. Desain Antarmuka

### 9.1 Tampilan Utama

* Judul game
* Tombol mulai
* Pilihan mode

---

### 9.2 Tampilan Game

* Area kiri: ikon toolbar
* Area kanan: deskripsi fungsi
* Cursor tangan (titik)
* Skor & timer

---

## 10. Alur Pengguna

1. User membuka aplikasi
2. Kamera aktif
3. User memilih mode
4. Game dimulai
5. User menggunakan tangan untuk bermain
6. Sistem memberikan feedback
7. Game selesai → skor ditampilkan

---

## 11. Integrasi Pembelajaran

Game ini mendukung:

### 11.1 Pendekatan Saintifik

* Mengamati → ikon toolbar
* Menanya → fungsi
* Mencoba → drag & drop
* Menalar → mencocokkan
* Mengomunikasikan → diskusi hasil

---

### 11.2 TPACK

* Technology → gesture + kamera
* Pedagogy → game-based learning
* Content → Microsoft Word

---

### 11.3 PJBL

* Siswa bisa membuat versi game sendiri sebagai proyek

---

## 12. Indikator Keberhasilan

* ≥ 80% siswa memahami fungsi toolbar
* Siswa aktif selama pembelajaran
* Siswa mampu menjelaskan fungsi fitur Word

---

## 13. Risiko dan Solusi

| Risiko                       | Solusi                    |
| ---------------------------- | ------------------------- |
| Kamera tidak stabil          | Gunakan pencahayaan cukup |
| Deteksi tangan kurang akurat | Kalibrasi posisi tangan   |
| Laptop siswa tidak kuat      | Gunakan versi ringan      |

---

## 14. Pengembangan Lanjutan

* Multiplayer antar siswa
* Leaderboard kelas
* Tambahan materi Word lanjutan
* Integrasi suara instruksi
* Versi berbasis web

---

## 15. Penutup

Game ini menggabungkan teknologi modern dengan pembelajaran untuk menciptakan pengalaman belajar yang interaktif, menyenangkan, dan relevan dengan dunia industri.

---
