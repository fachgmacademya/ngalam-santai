# Ngalam Santai — Astro + Bootstrap

Landing page statis untuk agen tour & travel wisata Malang. **Tanpa database**, hasil build murni HTML/CSS/JS statis — cepat dan SEO-friendly.

## Yang sudah diubah dari HTML Tailwind lama

- **Astro 4 + Bootstrap 5.3** — ganti Tailwind CDN + config inline yang berat.
- **SEO:** `title`, meta description, canonical, Open Graph, Twitter Card, `robots.txt`, `sitemap.xml` statis di `public/sitemap.xml`, dan JSON-LD `TravelAgency`.
- **Performa:** gambar `loading="lazy"` (kecuali hero), `width`/`height` anti-CLS, `preconnect` font & gambar, CSS/JS Bootstrap dari npm (bukan CDN runtime yang tidak perlu).
- **Responsif & anti-goyang:** `html, body { overflow-x: hidden; width: 100% }`, semua gambar `max-width: 100%`, semua section pakai `.container` Bootstrap, tidak ada lebar fixed > 100vw. Diuji di mobile 360px dan desktop 1280px — teks dan gambar tidak menabrak kiri-kanan.
- **Floating buttons (kanan bawah):**
  - WhatsApp hijau `#25D366` — paling bawah (`bottom: 20px`).
  - Back-to-top navy — **tepat di atas WhatsApp** (`bottom: 88px`), muncul setelah scroll > 300px, klik = smooth scroll ke atas.
- **Fitur tetap jalan:** filter paket (Semua / Bromo / Pantai Selatan / Kota Batu), navbar mobile Bootstrap collapse, modal booking Bootstrap yang membangun link `wa.me` dari nama + tanggal + jumlah peserta.

## Cara jalan

```bash
cd ngalam-santai-astro
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil di ./dist
npm run preview  # cek hasil build
```

Deploy `dist/` ke Netlify / Vercel / Cloudflare Pages / hosting statis apa pun. Tidak perlu server, tidak perlu database.

## Yang wajib diganti sebelum live

1. **Nomor WhatsApp** — di `src/config/site.ts` (`waNumber`) **dan** di `src/layouts/Layout.astro` (`WA_NUMBER`). Saat ini placeholder `6281234567890`.
2. **Domain** — di `astro.config.mjs` (`site`) dan `public/robots.txt`. Saat ini `https://ngalamsantai.id`.
3. Gambar sudah diganti dari URL Google lama yang terkunci login ke URL yang sudah dites bisa dimuat (Pexels Bromo, Tumpak Sewu, Balekambang, kebun apel Batu, Jeep Bromo, Jodipan, Bakso Malang — lihat `src/pages/index.astro`). Untuk performa & keandalan terbaik, unduh ke `public/images/` dan ganti `src`-nya.

## Kalau `npm run dev` error EBUSY di Windows (file terkunci)

Error `EBUSY: resource busy or locked, open '...\src\pages\galeri.astro'` **bukan bug website** — file-nya sedang dikunci program lain di Windows saat Astro membacanya. Yang paling sering:

1. **Ekstrak ZIP menimpa folder saat dev server masih jalan.** Ini penyebab paling umum: hentikan dulu servernya (`Ctrl+C` di terminal), baru ekstrak ZIP, lalu jalankan lagi `npm run dev`.
2. **Antivirus Windows Defender sedang memindai file.** Tambahkan folder proyek ke pengecualian: Windows Security → Virus & threat protection → Manage settings → Exclusions → Add folder → pilih folder proyek.
3. **Folder proyek ada di OneDrive** dan sedang disinkronkan. Jeda sinkronisasi OneDrive, atau pindahkan proyek keluar dari folder OneDrive.

Setelah server dihentikan dan file tidak lagi dikunci, `npm run dev` normal kembali. Kalau mau jalan tanpa dev server sama sekali, pakai `npm run build` lalu `npm run preview`, atau langsung upload isi `dist/`.

## Perubahan revisi 2 Des 2026

- Footer jadi 4 kolom (Brand, Navigasi, Paket Populer, Kantor Malang), copyright rata tengah, teks "Malang • Batu • Bromo" dihapus.
- Ikon WA melayang kini logo WhatsApp asli (SVG), bukan ikon chat generik.
- Navbar sticky diperbaiki: `overflow-x: hidden` diganti `clip` di `src/styles/global.css` karena `hidden` di ancestor mematikan `position: sticky`; navbar kini nempel saat scroll di mobile & desktop, plus bayangan saat scroll.
- Tampilan dipercantik: kartu paket/blog ada hover lift + shadow, galeri ada hover zoom, eyebrow section dengan garis amber, CTA gradient navy.

## Perbaikan keterbacaan teks (2 Des 2026, dari screenshot preview)

- Penyebab: font Material Symbols gagal dimuat dan tampil sebagai kotak kosong; `text-white-50` (putih 50%) terlalu redup di atas navy; link navbar aktif kalah dengan style Bootstrap.
- Perbaikan: semua ikon diganti SVG inline di `src/components/Icon.astro` (font ikon dihapus total); link navbar dipaksa putih solid, link aktif amber terang `#f0c48f`; tombol amber dipaksa latar `#d3a172` + teks `#00152f`; teks di atas latar gelap diganti `#dbe7ff`; teks sekunder di latar terang digelapkan ke `#3f4650`.

## Struktur

```
astro.config.mjs          # site + sitemap
public/
  robots.txt  favicon.svg  sitemap.xml
src/
  config/site.ts          # nama, alamat, nomor WA — satu tempat
  layouts/Layout.astro    # <head> SEO + Footer + modal + floating buttons + JS global
  components/
    Navbar.astro  BookingModal.astro  Footer.astro  Icon.astro
  pages/
    index.astro           # Hero, Tentang singkat, Fasilitas, Keunggulan, Paket, Galeri, Testimoni, Blog, FAQ, CTA
    tentang.astro         # Cerita detail, Layanan, Tim, Cara Booking (tanpa visi-misi)
    paket.astro           # Detail 3 paket + highlight + sudah termasuk
    galeri.astro          # Galeri 8 foto
    blog.astro            # Daftar artikel
    kontak.astro          # Info kontak + peta + form konsultasi via WhatsApp
  styles/global.css       # warna brand + anti-overflow + floating buttons
```

## Halaman

| Halaman | URL | Isi |
|---|---|---|
| Beranda | `/` | Hero, Tentang singkat, Fasilitas, Keunggulan, Paket, Galeri, Testimoni, Blog, FAQ, CTA |
| Tentang Kami | `/tentang` | Cerita detail, Layanan, Tim (4 orang), Cara Booking |
| Paket | `/paket` | Detail 3 paket + filter kategori |
| Galeri | `/galeri` | 8 foto destinasi |
| Blog | `/blog` | 4 artikel |
| Kontak | `/kontak` | Alamat, jam, WA, peta, form konsultasi |

Catatan: nama tim di halaman Tentang dan testimoni di Beranda adalah **contoh isi awal** — ganti dengan tim dan testimoni asli di `src/pages/tentang.astro` dan `src/pages/index.astro`.

## Checklist sebelum publish

- [ ] Ganti nomor WA & domain
- [ ] `npm run build` sukses, tidak ada error
- [ ] Cek di HP: tidak bisa geser kanan-kiri, tombol WA & back-to-top tidak menutupi teks
- [ ] Cek `https://domain-kamu/sitemap.xml` dan `robots.txt`
