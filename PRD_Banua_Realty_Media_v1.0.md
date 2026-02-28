# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Banua Realty Media

Version: 1.0 Status: MVP Target Area: Banjarmasin & Banjarbaru Tech
Stack: Next.js (App Router), Tailwind CSS, PWA Deployment: Vercel

------------------------------------------------------------------------

# 1. PRODUCT OVERVIEW

Banua Realty Media adalah portal jasa periklanan properti berbasis
mobile-first yang fokus pada wilayah Banjarmasin dan Banjarbaru.

Tujuan MVP: - Menampilkan listing properti - Menghasilkan lead
WhatsApp - Bisa diinstall sebagai aplikasi (PWA) - Tanpa login & tanpa
backend kompleks

------------------------------------------------------------------------

# 2. OBJECTIVES (3 BULAN PERTAMA)

1.  Launch portal PWA
2.  Minimal 20 listing aktif
3.  Semua lead masuk ke WhatsApp Sales
4.  SEO kota mulai terindeks Google

------------------------------------------------------------------------

# 3. TARGET USER

1.  Pemilik rumah yang ingin menjual
2.  Developer kecil-menengah
3.  Pembeli rumah kelas 200 juta -- 5 Miliar

------------------------------------------------------------------------

# 4. CORE FEATURES (MVP)

## 4.1 Home Page

-   Hero section + search bar
-   Dropdown kota
-   Properti terbaru
-   Properti unggulan
-   CTA "Pasang Properti"
-   Bottom navigation (mobile)

## 4.2 Listing Page

Filter: - Kota - Range harga - Tipe (Jual/Sewa)

## 4.3 Detail Properti

-   Galeri foto (swipe mobile)
-   Harga besar
-   Spesifikasi
-   Deskripsi
-   Embed Google Maps
-   Tombol WhatsApp sticky bottom

## 4.4 Pasang Properti

Form sederhana: - Nama - Nomor WhatsApp - Lokasi - Harga - Upload foto -
Tombol kirim (arah ke WhatsApp Admin)

------------------------------------------------------------------------

# 5. DATA STRUCTURE (STATIC JSON)

File: /data/properties.ts

Field: - id - title - city - price - type - bedrooms - bathrooms -
landSize - buildingSize - featured - images - description

------------------------------------------------------------------------

# 6. NON-FUNCTIONAL REQUIREMENTS

Performance: - Lighthouse mobile \> 85 - Load time \< 3 detik

Design: - Mobile-first - Minimalis & clean - Dominan biru navy

PWA: - manifest.json - service worker - installable - offline basic
caching

------------------------------------------------------------------------

# 7. USER FLOW

Pengunjung → Search → Klik Properti → Detail → Klik WhatsApp → Chat
Sales

------------------------------------------------------------------------

# 8. MONETIZATION MODEL

1.  Paket Foto
2.  Paket Video
3.  Paket Video + Voice Over
4.  Paket Video + Presenter
5.  Featured Listing berbayar

------------------------------------------------------------------------

# 9. ROADMAP (8 MINGGU)

Minggu 1--2: Setup Next.js + UI dasar

Minggu 3--4: Listing & detail page

Minggu 5: Setup PWA

Minggu 6: SEO halaman kota

Minggu 7--8: Input 20 listing manual

------------------------------------------------------------------------

# 10. DEPLOYMENT

Platform: Vercel Domain: Custom domain (.my.id / .id) SSL: Auto dari
Vercel

------------------------------------------------------------------------

END OF DOCUMENT
