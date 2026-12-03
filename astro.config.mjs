// @ts-check
import { defineConfig } from 'astro/config';

// GANTI dengan domain produksi kamu, misal https://ngalamsantai.id
// Ini dipakai untuk canonical dan Open Graph.
// Sitemap disediakan statis di public/sitemap.xml (satu halaman,
// jadi tidak butuh plugin — build tetap bersih & cepat).
export default defineConfig({
  site: 'https://ngalamsantai.id',
  // Output statis murni — tanpa server / database.
  // Hasil build ada di ./dist dan bisa di-host di Netlify, Vercel, Cloudflare Pages, atau hosting statis apa pun.
});
