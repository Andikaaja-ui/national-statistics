// Data resmi BPS (Badan Pusat Statistik) 2024, dibulatkan.
// Sumber: Statistik Indonesia 2025; Berita Resmi Statistik; Keadaan Angkatan
// Kerja di Indonesia Agustus 2024; Profil Kemiskinan di Indonesia
// September 2024; Indeks Pembangunan Manusia 2024.
var DATA = {
  year: 2024,
  source: 'Badan Pusat Statistik (BPS)',
  sourceNote: 'Angka di situs ini adalah angka resmi BPS tahun 2024 yang dibulatkan. Angka per provinsi dibulatkan ke satu desimal, sehingga jumlah seluruh provinsi dapat sedikit berbeda dari angka nasional.',

  population: {
    total: 281.6, // juta jiwa, estimasi pertengahan 2024
    growth: 1.09, // persen per tahun
    density: 147, // jiwa/km2
    male: 141.2, // juta jiwa
    female: 140.4, // juta jiwa
    sexRatio: 100.5 // laki-laki per 100 perempuan
  },

  ageGroups: [
    { label: '0–14 tahun', value: 68.1, share: 24.2 },
    { label: '15–64 tahun', value: 192.9, share: 68.5 },
    { label: '65 tahun ke atas', value: 20.5, share: 7.3 }
  ],

  // pop: juta jiwa 2024; density: jiwa/km2; ipm: Indeks Pembangunan Manusia 2024
  provinces: [
    { name: 'Jawa Barat', island: 'Jawa', pop: 49.9, density: 1343, ipm: 75.70 },
    { name: 'Jawa Timur', island: 'Jawa', pop: 41.8, density: 875, ipm: 74.23 },
    { name: 'Jawa Tengah', island: 'Jawa', pop: 38.0, density: 1107, ipm: 74.45 },
    { name: 'Sumatera Utara', island: 'Sumatera', pop: 16.0, density: 220, ipm: 73.55 },
    { name: 'Banten', island: 'Jawa', pop: 12.4, density: 1286, ipm: 74.92 },
    { name: 'DKI Jakarta', island: 'Jawa', pop: 10.6, density: 15904, ipm: 84.15 },
    { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.4, density: 202, ipm: 73.66 },
    { name: 'Lampung', island: 'Sumatera', pop: 9.3, density: 263, ipm: 70.88 },
    { name: 'Sumatera Selatan', island: 'Sumatera', pop: 9.0, density: 99, ipm: 71.63 },
    { name: 'Riau', island: 'Sumatera', pop: 7.0, density: 80, ipm: 73.86 },
    { name: 'Sumatera Barat', island: 'Sumatera', pop: 6.0, density: 143, ipm: 74.36 },
    { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.9, density: 40, ipm: 69.78 },
    { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5.7, density: 305, ipm: 71.22 },
    { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5.6, density: 115, ipm: 65.97 },
    { name: 'Aceh', island: 'Sumatera', pop: 5.5, density: 94, ipm: 73.12 },
    { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.3, density: 751, ipm: 77.57 },
    { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.2, density: 109, ipm: 72.38 },
    { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 3.9, density: 31, ipm: 79.28 },
    { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.8, density: 1206, ipm: 80.68 },
    { name: 'Jambi', island: 'Sumatera', pop: 3.7, density: 73, ipm: 72.78 },
    { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.1, density: 50, ipm: 69.89 },
    { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.8, density: 73, ipm: 71.64 },
    { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.7, density: 198, ipm: 74.18 },
    { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.7, density: 18, ipm: 72.70 },
    { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2.2, density: 267, ipm: 78.62 },
    { name: 'Bengkulu', island: 'Sumatera', pop: 2.1, density: 105, ipm: 72.41 },
    { name: 'Maluku', island: 'Maluku & Papua', pop: 2.0, density: 43, ipm: 70.34 },
    { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.6, density: 94, ipm: 69.05 },
    { name: 'Kepulauan Bangka Belitung', island: 'Sumatera', pop: 1.5, density: 91, ipm: 71.58 },
    { name: 'Papua Pegunungan', island: 'Maluku & Papua', pop: 1.5, density: 29, ipm: 60.51 },
    { name: 'Maluku Utara', island: 'Maluku & Papua', pop: 1.4, density: 44, ipm: 70.04 },
    { name: 'Papua Tengah', island: 'Maluku & Papua', pop: 1.3, density: 22, ipm: 63.10 },
    { name: 'Papua Barat', island: 'Maluku & Papua', pop: 1.3, density: 19, ipm: 66.49 },
    { name: 'Gorontalo', island: 'Sulawesi', pop: 1.2, density: 107, ipm: 69.84 },
    { name: 'Papua', island: 'Maluku & Papua', pop: 1.1, density: 13, ipm: 61.48 },
    { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.7, density: 10, ipm: 71.90 },
    { name: 'Papua Barat Daya', island: 'Maluku & Papua', pop: 0.6, density: 16, ipm: 65.18 },
    { name: 'Papua Selatan', island: 'Maluku & Papua', pop: 0.5, density: 4, ipm: 62.98 }
  ],

  gdp: {
    total: 22139, // Rp triliun, harga berlaku 2024
    perCapita: 78.6, // Rp juta per tahun 2024
    growth: [
      { year: 2019, value: 5.02 },
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.70 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 }
    ]
  },

  inflation: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 }
  ],

  // Pangsa terhadap PDB 2024, persen
  sectors: [
    { name: 'Industri Pengolahan', share: 18.67 },
    { name: 'Perdagangan Besar dan Eceran', share: 12.93 },
    { name: 'Pertanian, Kehutanan, dan Perikanan', share: 12.47 },
    { name: 'Konstruksi', share: 10.13 },
    { name: 'Pertambangan dan Penggalian', share: 8.36 },
    { name: 'Informasi dan Komunikasi', share: 4.36 },
    { name: 'Transportasi dan Pergudangan', share: 4.20 },
    { name: 'Jasa Keuangan dan Asuransi', share: 4.05 },
    { name: 'Sektor lainnya', share: 24.83 }
  ],

  // Tingkat Pengangguran Terbuka, persen (Agustus)
  unemployment: [
    { year: 2019, value: 5.28 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.76 }
  ],

  // Persentase penduduk miskin, persen (September)
  poverty: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 }
  ],
  povertyDetail: { mar2024: 9.03, sep2024: 8.57 },

  hdi: { national: 75.02 },

  education: {
    rls: 9.08, // rata-rata lama sekolah, tahun
    hls: 13.40, // harapan lama sekolah, tahun
    literacy: 96.53 // angka melek huruf 15 tahun ke atas, persen
  }
};
