export const site = {
  name: 'Ngalam Santai',
  tagline: 'Agen Tour & Travel Wisata Malang',
  description:
    'Jelajahi pesona Malang dengan langkah santai — dari sunrise Bromo, Tumpak Sewu, Pantai Selatan, sampai Kota Batu. Armada terawat, pemandu lokal, jadwal fleksibel.',
  url: 'https://ngalamsantai.id',
  address: 'Jl. Ijen Besar No. 42, Klojen, Kota Malang, Jawa Timur 65112',
  hours: 'Buka setiap hari: 07.00 – 21.00 WIB',
  // ⚠️ GANTI NOMOR INI dengan nomor WhatsApp admin, format internasional tanpa + / spasi.
  // Contoh: 6281234567890
  waNumber: '6281234567890',
  waDefaultText: 'Halo Ngalam Santai, saya mau konsultasi paket wisata Malang.',
};

export const waLink = (text: string) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(text)}`;
