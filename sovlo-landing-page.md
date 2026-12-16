# SOVLO: Brief Landing Page

> Essential Forms, Quiet Presence.

## 1. Ringkasan

| Item | Keterangan |
|---|---|
| Brand | SOVLO, lini pakaian casual-formal |
| Gaya | Elegan, minimalis, tenang |
| Audiens (asumsi) | Pria dan wanita 22–40 tahun, bekerja dengan gaya berpakaian rapi tetapi santai |
| Tujuan halaman | Memperkenalkan brand dan mengarahkan pengunjung melihat koleksi |
| Aksi utama | "Lihat koleksi" |
| Aksi kedua | "Pesan lewat WhatsApp" |
| Bahasa | Indonesia, tagline tetap bahasa Inggris |

## 2. Design Token

```css
:root {
  --charcoal: #1C1C1E;  /* teks utama, tombol, footer */
  --off-white: #F5F4F0; /* latar utama */
  --espresso: #3B2F2F;  /* section cerita brand, hover tombol */
  --taupe: #8C8275;     /* garis, ikon, teks besar saja */
  --navy: #1E293B;      /* tautan, fokus keyboard */

  --font-display: "Jost", "Futura", sans-serif;
  --font-body: "Instrument Sans", "Helvetica Neue", sans-serif;

  --space-1: 8px;
  --space-2: 16px;
  --space-3: 32px;
  --space-4: 64px;
  --space-5: 128px;

  --radius: 2px;
}
```

Catatan kontras: Warm Taupe di atas Off-White hanya sekitar 3,4:1, jadi jangan dipakai untuk teks kecil.

## 3. Tipografi

| Elemen | Font | Ukuran desktop / mobile | Bobot | Tracking |
|---|---|---|---|---|
| Wordmark | Jost | 24px / 20px | 500 | 0.35em |
| Judul hero | Jost | 72px / 40px | 500 | 0 |
| Judul section | Jost | 40px / 28px | 500 | 0 |
| Isi | Instrument Sans | 17px / 16px | 400 | 0 |
| Tombol dan menu | Instrument Sans | 15px | 500 | 0.02em |

- Huruf kapital berjarak lebar hanya untuk wordmark **SOVLO**.
- Judul dan tombol memakai sentence case.
- Panjang baris teks maksimal 65 karakter.

## 4. Prinsip Visual

1. **Banyak ruang kosong.** Jarak antar-section 128px di desktop dan 64px di mobile.
2. **Foto sebagai pusat perhatian.** Cahaya alami, latar polos, tekstur kain terlihat jelas.
3. **Satu elemen khas:** monogram S dan O yang bertumpuk, tampil tonal (sewarna latar) seperti bordir pada kain.
4. **Gerak seperlunya.** Hanya fade halus pada hero saat halaman dibuka.
5. **Hindari** gradien, bayangan tebal, sudut membulat besar, dan banner diskon yang ramai.

## 5. Struktur Halaman

```text
┌──────────────────────────────────────────────┐
│ S O V L O      Koleksi  Material  Cerita     │
├───────────────────────┬──────────────────────┤
│ Essential Forms,      │                      │
│ Quiet Presence.       │     FOTO MODEL       │
│ [Lihat koleksi]       │                      │
├───────────────────────┴──────────────────────┤
│ Koleksi:  [ foto ]   [ foto ]   [ foto ]     │
├──────────────────────┬───────────────────────┤
│ FOTO DETAIL KAIN     │ Material dan detail   │
├──────────────────────┴───────────────────────┤
│ Cerita brand (latar Espresso)                │
├──────────────────────────────────────────────┤
│ Daftar kabar koleksi                         │
├──────────────────────────────────────────────┤
│ Footer (latar Charcoal)                      │
└──────────────────────────────────────────────┘
```

Teks rata kiri di semua section.

## 6. Konten per Section

### 6.1 Navigasi
- Kiri: wordmark `S O V L O`
- Kanan: Koleksi, Material, Cerita
- Sticky, latar Off-White, garis bawah tipis muncul setelah di-scroll
- Mobile: tombol "Menu" membuka panel layar penuh

### 6.2 Hero
- **Judul:** Essential Forms, Quiet Presence.
- **Subjudul:** Pakaian casual-formal dengan potongan bersih, untuk dipakai dari ruang rapat sampai makan malam.
- **Tombol utama:** Lihat koleksi
- **Tautan kedua:** Pesan lewat WhatsApp
- **Foto:** `hero.jpg`, rasio 4:5, model memakai kemeja Off-White dan celana Charcoal

### 6.3 Koleksi
**Judul:** Koleksi pertama

| Produk | Deskripsi singkat | Warna | Harga | Foto |
|---|---|---|---|---|
| Kemeja Esensial | Kerah rapi, potongan santai | Off-White | [isi harga] | `kemeja.jpg` |
| Celana Lurus | Garis jatuh bersih dari pinggang | Charcoal | [isi harga] | `celana.jpg` |
| Overshirt Ringan | Lapisan luar tanpa kesan berat | Espresso | [isi harga] | `overshirt.jpg` |

- Desktop 3 kolom, tablet 2 kolom, mobile 1 kolom
- Hover: foto berganti ke tampilan detail
- Tombol tiap produk: "Pesan lewat WhatsApp" dengan pesan otomatis berisi nama produk

### 6.4 Material dan Detail
**Judul:** Detail yang terlihat dari dekat

- **Bahan:** [isi jenis kain dan gramasi]
- **Bordir tonal:** monogram sewarna kain di ujung manset dan saku belakang
- **Label:** wordmark pada label kerah dan hangtag cotton paper

Foto: `detail-bordir.jpg`, close-up manset.

### 6.5 Cerita Brand
**Judul:** Tenang, tetapi tetap terasa hadir

**Isi:** SOVLO dibuat untuk orang yang tidak perlu berpakaian mencolok agar diperhatikan. Kami berfokus pada bentuk yang esensial, warna yang mudah dipadukan, dan detail kecil yang baru terlihat saat didekati.

### 6.6 Daftar Kabar
- **Judul:** Dapatkan kabar koleksi berikutnya
- **Input:** Alamat email
- **Tombol:** Daftar
- **Berhasil:** "Sudah terdaftar. Kabar berikutnya akan kami kirim ke email kamu."
- **Gagal:** "Email belum valid. Periksa lagi, contoh: nama@email.com."

### 6.7 Footer
- Wordmark dan tagline
- Instagram, WhatsApp, [marketplace]
- Panduan ukuran, pengiriman, penukaran
- © 2026 SOVLO

## 7. Komponen

| Komponen | Gaya |
|---|---|
| Tombol utama | Latar Charcoal, teks Off-White, radius 2px, hover Espresso |
| Tautan | Navy, bergaris bawah |
| Kartu produk | Tanpa border dan bayangan, foto rasio 4:5 |
| Input | Garis bawah 1px Charcoal, label selalu terlihat |
| Fokus keyboard | Outline 2px Navy; di latar gelap pakai Off-White |

## 8. Kebutuhan Teknis

- HTML, CSS, dan JavaScript ringan (atau Next.js + Tailwind)
- Mobile-first, breakpoint 768px dan 1024px
- Gambar WebP/AVIF dengan `loading="lazy"`, kecuali foto hero
- HTML semantik, `alt` pada semua foto, menghormati `prefers-reduced-motion`
- Target Lighthouse minimal 90 untuk Performance dan Accessibility

**SEO**
- Title: `SOVLO | Pakaian Casual-Formal Minimalis`
- Description: `Essential Forms, Quiet Presence. Pakaian casual-formal dengan potongan bersih dan warna yang mudah dipadukan.`

## 9. Checklist Sebelum Rilis

- [ ] Harga, bahan, dan nomor WhatsApp sudah diisi
- [ ] Foto asli menggantikan placeholder
- [ ] Formulir email tersambung ke layanan pengirim
- [ ] Tampilan sudah dicek di ponsel, tablet, dan desktop
- [ ] Seluruh halaman bisa dinavigasi dengan keyboard

## 10. Prompt Siap Pakai

```text
Buat landing page SOVLO berdasarkan brief ini. Ikuti design token, tipografi,
struktur, dan copy persis seperti tertulis. Gunakan HTML, CSS, dan JavaScript,
mobile-first. Untuk foto yang belum ada, pakai blok warna polos sesuai palet
dengan keterangan nama file. Jangan menambah section, gradien, atau animasi
di luar brief.
```
