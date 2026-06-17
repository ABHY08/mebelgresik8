/* ============================================================
   SAHABAT MEBEL — main.js
   Premium Furniture E-Commerce — NO custom order
   ============================================================ */

'use strict';

/* ── PRODUCT DATA ────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 1,
    name: 'Sofa Premium Scandinavian 3-Seater',
    category: 'sofa',
    material: 'microfiber',
    images: [
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
    ],
    price: 4850000,
    priceOriginal: 6200000,
    badge: 'sale',
    badgeText: 'PROMO',
    rating: 4.9,
    ratingCount: 142,
    width: '210 cm',
    material_label: 'Microfiber Premium',
    desc: 'Sofa 3 dudukan bergaya Scandinavian dengan busa HD berkualitas tinggi. Rangka kayu solid jati, kain microfiber anti noda, tersedia dalam 4 pilihan warna.',
    specs: [
      { label: 'Ukuran', val: '210 × 85 × 80 cm' },
      { label: 'Bahan Rangka', val: 'Kayu Jati Solid' },
      { label: 'Bahan Kain', val: 'Microfiber Premium' },
      { label: 'Busa', val: 'HD Foam 25 kg/m³' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Abu-abu Muda', dim: '210×85×80 cm', price: 4850000, stock: true },
      { size: 'Beige', dim: '210×85×80 cm', price: 4850000, stock: true },
      { size: 'Dark Navy', dim: '210×85×80 cm', price: 4950000, stock: true },
      { size: 'Sage Green', dim: '210×85×80 cm', price: 4950000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 2,
    name: 'Sofa L-Shape Modern Minimalist',
    category: 'sofa',
    material: 'fabric',
    images: [
      'assets/images/sofa2.png',
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
    ],
    price: 7200000,
    priceOriginal: null,
    badge: 'new',
    badgeText: 'BARU',
    rating: 4.8,
    ratingCount: 67,
    width: '260 cm',
    material_label: 'Fabric Woven',
    desc: 'Sofa L-shape modern dengan desain minimalis. Busa high density, rangka besi powder coat, kaki kayu walnut solid.',
    specs: [
      { label: 'Ukuran', val: '260 × 175 × 82 cm' },
      { label: 'Bahan Rangka', val: 'Besi Powder Coat + Kayu Walnut' },
      { label: 'Bahan Kain', val: 'Fabric Woven Premium' },
      { label: 'Busa', val: 'HD Foam 28 kg/m³' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Cream / Putih', dim: '260×175×82 cm', price: 7200000, stock: true },
      { size: 'Stone Grey', dim: '260×175×82 cm', price: 7200000, stock: true },
      { size: 'Terracotta', dim: '260×175×82 cm', price: 7400000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 3,
    name: 'Sofa Velvet 2-Seater Luxury',
    category: 'sofa',
    material: 'velvet',
    images: [
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
      'assets/images/sofa3.png',
    ],
    price: 5600000,
    priceOriginal: 6800000,
    badge: 'promo',
    badgeText: 'HEMAT 18%',
    rating: 4.9,
    ratingCount: 89,
    width: '165 cm',
    material_label: 'Velvet Mewah',
    desc: 'Sofa 2 dudukan dengan kain velvet premium, sentuhan mewah dan elegan. Kaki kayu jepara finishing gold, busa high density.',
    specs: [
      { label: 'Ukuran', val: '165 × 82 × 85 cm' },
      { label: 'Bahan Rangka', val: 'Kayu Mahoni Solid' },
      { label: 'Bahan Kain', val: 'Velvet Premium' },
      { label: 'Kaki', val: 'Kayu Jepara Finishing Gold' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Emerald Green', dim: '165×82×85 cm', price: 5600000, stock: true },
      { size: 'Dusty Pink', dim: '165×82×85 cm', price: 5600000, stock: true },
      { size: 'Navy Blue', dim: '165×82×85 cm', price: 5800000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 4,
    name: 'Kursi Makan Kayu Jati Premium',
    category: 'kursi',
    material: 'kayu',
    images: [
      'assets/images/chair1.png',
      'assets/images/chair2.png',
      'assets/images/chair1.png',
      'assets/images/chair2.png',
    ],
    price: 1250000,
    priceOriginal: null,
    badge: null,
    badgeText: null,
    rating: 4.8,
    ratingCount: 201,
    width: '45 cm',
    material_label: 'Kayu Jati',
    desc: 'Kursi makan dari kayu jati solid grade A. Finishing natural oil yang menonjolkan serat kayu alami. Kokoh dan tahan lama.',
    specs: [
      { label: 'Ukuran', val: '45 × 50 × 90 cm' },
      { label: 'Material', val: 'Kayu Jati Solid Grade A' },
      { label: 'Finishing', val: 'Natural Teak Oil' },
      { label: 'Kapasitas', val: '120 kg' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Natural', dim: '45×50×90 cm', price: 1250000, stock: true },
      { size: 'Walnut Dark', dim: '45×50×90 cm', price: 1250000, stock: true },
      { size: 'White Wash', dim: '45×50×90 cm', price: 1350000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 5,
    name: 'Kursi Kerja Ergonomis Mesh',
    category: 'kursi',
    material: 'fabric',
    images: [
      'assets/images/chair2.png',
      'assets/images/chair1.png',
      'assets/images/chair2.png',
      'assets/images/chair1.png',
    ],
    price: 2350000,
    priceOriginal: 2800000,
    badge: 'sale',
    badgeText: 'DISKON',
    rating: 4.7,
    ratingCount: 312,
    width: '65 cm',
    material_label: 'Mesh Breathable',
    desc: 'Kursi kerja ergonomis dengan sandaran mesh breathable, sandaran kepala adjustable, dan armrest 4D. Ideal untuk WFH dan kantor.',
    specs: [
      { label: 'Ukuran', val: '65 × 70 × 115-125 cm' },
      { label: 'Material Sandaran', val: 'Mesh Breathable' },
      { label: 'Dudukan', val: 'Busa Memory Foam' },
      { label: 'Mekanisme', val: 'Tilt + Height Adjustable' },
      { label: 'Garansi', val: '3 Tahun' },
    ],
    variants: [
      { size: 'Hitam', dim: '65×70×115-125 cm', price: 2350000, stock: true },
      { size: 'Abu-abu', dim: '65×70×115-125 cm', price: 2350000, stock: true },
      { size: 'Putih', dim: '65×70×115-125 cm', price: 2450000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 6,
    name: 'Meja Makan Marmer 6 Kursi',
    category: 'meja',
    material: 'marmer',
    images: [
      'assets/images/table1.png',
      'assets/images/meja2.png',
      'assets/images/meja3.png',
      'assets/images/table1.png',
    ],
    price: 8900000,
    priceOriginal: 10500000,
    badge: 'hot',
    badgeText: 'TERLARIS',
    rating: 5.0,
    ratingCount: 54,
    width: '180 cm',
    material_label: 'Marmer Sintetis',
    desc: 'Set meja makan 6 kursi dengan top table marmer sintetis anti gores dan anti noda. Kaki besi hitam powder coat, termasuk 6 kursi microfiber.',
    specs: [
      { label: 'Ukuran Meja', val: '180 × 90 × 76 cm' },
      { label: 'Material Top', val: 'Marmer Sintetis Premium' },
      { label: 'Kaki', val: 'Besi Powder Coat Hitam' },
      { label: 'Kursi', val: '6 pcs Microfiber' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Putih Marmer 180cm (6 kursi)', dim: '180×90×76 cm', price: 8900000, stock: true },
      { size: 'Hitam Marmer 180cm (6 kursi)', dim: '180×90×76 cm', price: 9200000, stock: true },
      { size: 'Putih Marmer 140cm (4 kursi)', dim: '140×80×76 cm', price: 7200000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 7,
    name: 'Meja Kerja Home Office Minimalis',
    category: 'meja',
    material: 'mdf',
    images: [
      'assets/images/meja2.png',
      'assets/images/meja3.png',
      'assets/images/table1.png',
      'assets/images/meja2.png',
    ],
    price: 1850000,
    priceOriginal: null,
    badge: 'new',
    badgeText: 'BARU',
    rating: 4.8,
    ratingCount: 88,
    width: '120 cm',
    material_label: 'MDF + HPL',
    desc: 'Meja kerja minimalis dengan laci samping dan rak kecil built-in. Material MDF dilapisi HPL anti gores, kaki besi adjustable.',
    specs: [
      { label: 'Ukuran', val: '120 × 60 × 75 cm' },
      { label: 'Material', val: 'MDF Dilapisi HPL' },
      { label: 'Kaki', val: 'Besi Adjustable ±3 cm' },
      { label: 'Laci', val: '1 Laci + Slot Keyboard' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Oak Natural', dim: '120×60×75 cm', price: 1850000, stock: true },
      { size: 'Putih Matte', dim: '120×60×75 cm', price: 1850000, stock: true },
      { size: 'Oak + Kaki Hitam', dim: '120×60×75 cm', price: 1950000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 8,
    name: 'Meja Kopi Kayu Solid + Besi',
    category: 'meja',
    material: 'kayu',
    images: [
      'assets/images/meja3.png',
      'assets/images/table1.png',
      'assets/images/meja2.png',
      'assets/images/meja3.png',
    ],
    price: 2100000,
    priceOriginal: 2500000,
    badge: 'sale',
    badgeText: 'HEMAT 16%',
    rating: 4.9,
    ratingCount: 73,
    width: '100 cm',
    material_label: 'Kayu Solid + Besi',
    desc: 'Coffee table gaya industrial dengan top kayu solid dan kaki besi hitam. Tersedia pilihan ukuran dan finishing kayu.',
    specs: [
      { label: 'Ukuran', val: '100 × 55 × 45 cm' },
      { label: 'Material Top', val: 'Kayu Akasia Solid' },
      { label: 'Kaki', val: 'Besi Hitam Powder Coat' },
      { label: 'Finishing', val: 'Wood Stain + Clear Coat' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Natural Oak 100cm', dim: '100×55×45 cm', price: 2100000, stock: true },
      { size: 'Walnut Dark 100cm', dim: '100×55×45 cm', price: 2100000, stock: true },
      { size: 'Natural Oak 120cm', dim: '120×60×45 cm', price: 2400000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 9,
    name: 'Lemari Pakaian 4 Pintu Sliding Mirror',
    category: 'lemari',
    material: 'mdf',
    images: [
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
    ],
    price: 6500000,
    priceOriginal: 7800000,
    badge: 'sale',
    badgeText: 'DISKON 17%',
    rating: 4.8,
    ratingCount: 119,
    width: '200 cm',
    material_label: 'MDF + HPL',
    desc: 'Lemari pakaian 4 pintu sliding dengan cermin full, interior lengkap dengan rak, gantungan pakaian, dan laci. Material MDF HPL.',
    specs: [
      { label: 'Ukuran', val: '200 × 60 × 220 cm' },
      { label: 'Material', val: 'MDF Dilapisi HPL' },
      { label: 'Pintu', val: '4 Sliding + Cermin Full' },
      { label: 'Interior', val: 'Rak + Gantungan + 2 Laci' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Putih Matte 200cm', dim: '200×60×220 cm', price: 6500000, stock: true },
      { size: 'Abu-abu HPL 200cm', dim: '200×60×220 cm', price: 6700000, stock: true },
      { size: 'Oak HPL 200cm', dim: '200×60×220 cm', price: 6900000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 10,
    name: 'Lemari TV Minimalis Nordic',
    category: 'lemari',
    material: 'mdf',
    images: [
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
    ],
    price: 2750000,
    priceOriginal: null,
    badge: 'new',
    badgeText: 'BARU',
    rating: 4.7,
    ratingCount: 41,
    width: '160 cm',
    material_label: 'MDF + HPL',
    desc: 'Lemari TV gaya Nordic dengan panel pintu dan rak terbuka. Material MDF HPL, kaki kayu solid, desain clean dan modern.',
    specs: [
      { label: 'Ukuran', val: '160 × 35 × 55 cm' },
      { label: 'Material', val: 'MDF HPL + Kaki Kayu Solid' },
      { label: 'Kapasitas TV', val: 'Hingga 75 inch' },
      { label: 'Pintu', val: '2 Pintu + Rak Terbuka' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Putih + Kaki Oak', dim: '160×35×55 cm', price: 2750000, stock: true },
      { size: 'Hitam + Kaki Walnut', dim: '160×35×55 cm', price: 2850000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 11,
    name: 'Rak Buku Dinding Kayu Floating',
    category: 'rak',
    material: 'kayu',
    images: [
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
    ],
    price: 850000,
    priceOriginal: null,
    badge: null,
    badgeText: null,
    rating: 4.6,
    ratingCount: 287,
    width: '80 cm',
    material_label: 'Kayu Pinus',
    desc: 'Rak dinding floating dari kayu pinus solid. Instalasi mudah, tersedia dalam berbagai ukuran. Cocok untuk buku, dekorasi, dan tanaman.',
    specs: [
      { label: 'Ukuran', val: '80 × 20 × 15 cm' },
      { label: 'Material', val: 'Kayu Pinus Solid' },
      { label: 'Finishing', val: 'Natural + Clear Coat' },
      { label: 'Kapasitas', val: '15 kg per rak' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Natural 80cm', dim: '80×20×15 cm', price: 850000, stock: true },
      { size: 'Natural 100cm', dim: '100×20×15 cm', price: 1050000, stock: true },
      { size: 'Walnut 80cm', dim: '80×20×15 cm', price: 950000, stock: true },
      { size: 'Walnut 100cm', dim: '100×20×15 cm', price: 1150000, stock: false },
    ],
    isPromo: false,
  },
  {
    id: 12,
    name: 'Rak Serbaguna Industrial 5 Tingkat',
    category: 'rak',
    material: 'kayu',
    images: [
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
    ],
    price: 1650000,
    priceOriginal: 1950000,
    badge: 'sale',
    badgeText: 'PROMO',
    rating: 4.8,
    ratingCount: 156,
    width: '80 cm',
    material_label: 'Kayu + Besi',
    desc: 'Rak serbaguna 5 tingkat gaya industrial. Papan kayu pinus solid + rangka besi hitam powder coat. Cocok untuk ruang tamu, kamar, atau kantor.',
    specs: [
      { label: 'Ukuran', val: '80 × 30 × 180 cm' },
      { label: 'Material', val: 'Kayu Pinus + Besi Powder Coat' },
      { label: 'Jumlah Rak', val: '5 tingkat' },
      { label: 'Kapasitas', val: '30 kg per tingkat' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Natural + Besi Hitam', dim: '80×30×180 cm', price: 1650000, stock: true },
      { size: 'Walnut + Besi Hitam', dim: '80×30×180 cm', price: 1750000, stock: true },
      { size: 'Natural + Besi Putih', dim: '80×30×180 cm', price: 1650000, stock: false },
    ],
    isPromo: true,
  },

  /* ── PRODUK BARU ─────────────────────────────────────────── */
  {
    id: 13,
    name: 'Springbed Kasur Premium Orthopedic',
    category: 'kasur',
    material: 'fabric',
    images: [
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
    ],
    price: 3750000,
    priceOriginal: 4800000,
    badge: 'hot',
    badgeText: 'TERLARIS',
    rating: 4.9,
    ratingCount: 348,
    width: '160 cm',
    material_label: 'Pocket Spring',
    desc: 'Kasur springbed orthopedic dengan sistem pocket spring individual 800 per. Lapisan memory foam + pillow top, sangat nyaman untuk tidur berkualitas. Tersedia ukuran Single, Queen, dan King.',
    specs: [
      { label: 'Ukuran Queen', val: '160 × 200 × 30 cm' },
      { label: 'Sistem Per', val: 'Pocket Spring 800 per' },
      { label: 'Lapisan', val: 'Memory Foam + Pillow Top' },
      { label: 'Kain Cover', val: 'Jacquard Anti-bakteri' },
      { label: 'Garansi', val: '5 Tahun' },
    ],
    variants: [
      { size: 'Single 120×200 cm', dim: '120×200×30 cm', price: 2750000, stock: true },
      { size: 'Queen 160×200 cm', dim: '160×200×30 cm', price: 3750000, stock: true },
      { size: 'King 180×200 cm', dim: '180×200×30 cm', price: 4500000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 14,
    name: 'Tempat Tidur Minimalis Kayu Jati',
    category: 'kasur',
    material: 'kayu',
    images: [
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
    ],
    price: 4200000,
    priceOriginal: null,
    badge: 'new',
    badgeText: 'BARU',
    rating: 4.8,
    ratingCount: 92,
    width: '160 cm',
    material_label: 'Kayu Jati',
    desc: 'Dipan / ranjang tidur minimalis dari kayu jati solid. Desain bersih tanpa kepala yang berlebihan, cocok untuk kamar modern. Kasur tidak termasuk.',
    specs: [
      { label: 'Ukuran Queen', val: '170 × 210 × 40 cm' },
      { label: 'Material', val: 'Kayu Jati Solid Grade A' },
      { label: 'Finishing', val: 'Natural Teak Oil' },
      { label: 'Kapasitas', val: '250 kg' },
      { label: 'Garansi', val: '3 Tahun' },
    ],
    variants: [
      { size: 'Single 120×200 cm', dim: '130×210×40 cm', price: 3200000, stock: true },
      { size: 'Queen 160×200 cm', dim: '170×210×40 cm', price: 4200000, stock: true },
      { size: 'King 180×200 cm', dim: '190×210×40 cm', price: 4800000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 15,
    name: 'Kasur Busa HD Premium Anti-Bakteri',
    category: 'kasur',
    material: 'fabric',
    images: [
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
    ],
    price: 1250000,
    priceOriginal: 1600000,
    badge: 'sale',
    badgeText: 'HEMAT 22%',
    rating: 4.7,
    ratingCount: 215,
    width: '160 cm',
    material_label: 'Busa HD',
    desc: 'Kasur busa high density 30 kg/m³ dengan teknologi anti-bakteri dan anti-tungau. Ringan, mudah dipindahkan, cocok untuk kamar kos dan anak.',
    specs: [
      { label: 'Ukuran Queen', val: '160 × 200 × 20 cm' },
      { label: 'Busa', val: 'HD Foam 30 kg/m³' },
      { label: 'Cover', val: 'Jacquard Anti-bakteri' },
      { label: 'Ketebalan', val: '20 cm' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Single 90×200 cm', dim: '90×200×20 cm', price: 750000, stock: true },
      { size: 'Single 120×200 cm', dim: '120×200×20 cm', price: 950000, stock: true },
      { size: 'Queen 160×200 cm', dim: '160×200×20 cm', price: 1250000, stock: true },
      { size: 'King 180×200 cm', dim: '180×200×20 cm', price: 1450000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 16,
    name: 'Rak Sepatu Minimalis 6 Tingkat',
    category: 'rak-sepatu',
    material: 'mdf',
    images: [
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
    ],
    price: 650000,
    priceOriginal: 850000,
    badge: 'sale',
    badgeText: 'PROMO',
    rating: 4.7,
    ratingCount: 423,
    width: '60 cm',
    material_label: 'MDF + HPL',
    desc: 'Rak sepatu 6 tingkat kapasitas 18-24 pasang sepatu. Material MDF HPL anti gores, mudah dirakit, desain minimalis cocok di depan pintu atau di dalam lemari.',
    specs: [
      { label: 'Ukuran', val: '60 × 30 × 120 cm' },
      { label: 'Material', val: 'MDF Dilapisi HPL' },
      { label: 'Kapasitas', val: '18-24 pasang sepatu' },
      { label: 'Tingkat', val: '6 susun' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Putih Matte', dim: '60×30×120 cm', price: 650000, stock: true },
      { size: 'Oak Natural', dim: '60×30×120 cm', price: 650000, stock: true },
      { size: 'Hitam Matte', dim: '60×30×120 cm', price: 680000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 17,
    name: 'Rak Sepatu Rotan Boho 4 Tingkat',
    category: 'rak-sepatu',
    material: 'kayu',
    images: [
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
    ],
    price: 890000,
    priceOriginal: null,
    badge: 'new',
    badgeText: 'BARU',
    rating: 4.8,
    ratingCount: 87,
    width: '65 cm',
    material_label: 'Kayu + Rotan',
    desc: 'Rak sepatu gaya Boho dengan kombinasi kayu solid dan anyaman rotan. Tampilan alami dan estetis, cocok untuk dekorasi rumah modern.',
    specs: [
      { label: 'Ukuran', val: '65 × 35 × 100 cm' },
      { label: 'Material', val: 'Kayu Pinus + Anyaman Rotan' },
      { label: 'Kapasitas', val: '12-16 pasang sepatu' },
      { label: 'Tingkat', val: '4 susun' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Natural Rotan', dim: '65×35×100 cm', price: 890000, stock: true },
      { size: 'Hitam + Rotan', dim: '65×35×100 cm', price: 920000, stock: true },
    ],
    isPromo: false,
  },
  {
    id: 18,
    name: 'Rak Sepatu Pintu Gantung 10 Kantong',
    category: 'rak-sepatu',
    material: 'fabric',
    images: [
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
      'assets/images/rak1.png',
    ],
    price: 185000,
    priceOriginal: 250000,
    badge: 'sale',
    badgeText: 'HEMAT 26%',
    rating: 4.6,
    ratingCount: 612,
    width: '45 cm',
    material_label: 'Kanvas Premium',
    desc: 'Rak sepatu gantung di pintu dengan 10 kantong, terbuat dari kanvas premium yang kuat. Hemat tempat, mudah dipasang, cocok untuk kos dan apartemen.',
    specs: [
      { label: 'Ukuran', val: '45 × 10 × 120 cm' },
      { label: 'Material', val: 'Kanvas Premium' },
      { label: 'Kapasitas', val: '10 pasang sepatu' },
      { label: 'Pemasangan', val: 'Hook over-the-door' },
      { label: 'Garansi', val: '6 Bulan' },
    ],
    variants: [
      { size: 'Abu-abu 10 kantong', dim: '45×10×120 cm', price: 185000, stock: true },
      { size: 'Krem 10 kantong', dim: '45×10×120 cm', price: 185000, stock: true },
      { size: 'Abu-abu 20 kantong', dim: '45×10×240 cm', price: 320000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 19,
    name: 'Meja Belajar Anak Ergonomis Adjustable',
    category: 'meja',
    material: 'mdf',
    images: [
      'assets/images/meja2.png',
      'assets/images/meja3.png',
      'assets/images/meja2.png',
      'assets/images/meja3.png',
    ],
    price: 2100000,
    priceOriginal: 2600000,
    badge: 'hot',
    badgeText: 'BEST SELLER',
    rating: 4.9,
    ratingCount: 287,
    width: '100 cm',
    material_label: 'MDF + HPL',
    desc: 'Meja belajar anak yang bisa disesuaikan tingginya (adjustable) sesuai pertumbuhan anak. Tersedia dengan kursi, fitur rak buku built-in dan lampu belajar. Ramah anak, tidak ada sudut tajam.',
    specs: [
      { label: 'Ukuran', val: '100 × 60 × 60-80 cm' },
      { label: 'Material', val: 'MDF HPL Anti-gores' },
      { label: 'Tinggi', val: 'Adjustable 60-80 cm' },
      { label: 'Rak', val: 'Built-in Rak Buku' },
      { label: 'Garansi', val: '1 Tahun' },
    ],
    variants: [
      { size: 'Pink + Kursi', dim: '100×60×60-80 cm', price: 2100000, stock: true },
      { size: 'Biru + Kursi', dim: '100×60×60-80 cm', price: 2100000, stock: true },
      { size: 'Putih + Kursi', dim: '100×60×60-80 cm', price: 2100000, stock: true },
      { size: 'Meja Only - Oak', dim: '100×60×60-80 cm', price: 1500000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 20,
    name: 'Kursi Tamu Sofa Set 3+2+1 Classic',
    category: 'sofa',
    material: 'velvet',
    images: [
      'assets/images/sofa2.png',
      'assets/images/sofa3.png',
      'assets/images/sofa1.png',
      'assets/images/sofa2.png',
    ],
    price: 11500000,
    priceOriginal: 14000000,
    badge: 'sale',
    badgeText: 'HEMAT 18%',
    rating: 4.9,
    ratingCount: 73,
    width: '320 cm',
    material_label: 'Velvet Premium',
    desc: 'Set sofa tamu lengkap 3+2+1 dudukan dengan desain klasik mewah. Rangka kayu jati solid, kain velvet premium, kaki gold finishing. Termasuk 6 bantal dekorasi.',
    specs: [
      { label: 'Set', val: '3+2+1 Dudukan' },
      { label: 'Bahan Rangka', val: 'Kayu Jati Solid' },
      { label: 'Bahan Kain', val: 'Velvet Premium' },
      { label: 'Kaki', val: 'Metal Gold Finishing' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Dark Grey Velvet', dim: 'Set 3+2+1', price: 11500000, stock: true },
      { size: 'Royal Blue Velvet', dim: 'Set 3+2+1', price: 11500000, stock: true },
      { size: 'Cream Velvet', dim: 'Set 3+2+1', price: 11800000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 21,
    name: 'Sofa Bed Multifungsi Lipat 3-in-1',
    category: 'sofa',
    material: 'microfiber',
    images: [
      'assets/images/sofa1.png',
      'assets/images/sofa3.png',
      'assets/images/sofa2.png',
      'assets/images/sofa1.png',
    ],
    price: 3200000,
    priceOriginal: 3900000,
    badge: 'hot',
    badgeText: 'TERLARIS',
    rating: 4.8,
    ratingCount: 198,
    width: '195 cm',
    material_label: 'Microfiber',
    desc: 'Sofa bed multifungsi 3-in-1: bisa digunakan sebagai sofa, tempat duduk panjang (chaise), atau kasur single. Ideal untuk ruangan kecil, kos, studio, dan apartemen.',
    specs: [
      { label: 'Ukuran Sofa', val: '195 × 80 × 85 cm' },
      { label: 'Ukuran Kasur', val: '195 × 160 × 45 cm' },
      { label: 'Bahan Kain', val: 'Microfiber Anti-noda' },
      { label: 'Busa', val: 'HD Foam 28 kg/m³' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Abu-abu Microfiber', dim: '195×80-160×85 cm', price: 3200000, stock: true },
      { size: 'Dark Blue Microfiber', dim: '195×80-160×85 cm', price: 3200000, stock: true },
      { size: 'Olive Green Microfiber', dim: '195×80-160×85 cm', price: 3400000, stock: true },
    ],
    isPromo: true,
  },
  {
    id: 22,
    name: 'Lemari Dapur Atas Bawah Kitchen Set',
    category: 'lemari',
    material: 'mdf',
    images: [
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
      'assets/images/lemari2.png',
      'assets/images/lemari1.png',
    ],
    price: 5800000,
    priceOriginal: 7200000,
    badge: 'sale',
    badgeText: 'DISKON 19%',
    rating: 4.8,
    ratingCount: 134,
    width: '180 cm',
    material_label: 'MDF + HPL',
    desc: 'Kitchen set lemari dapur atas dan bawah 180 cm. Material MDF HPL tahan air dan anti-jamur, engsel soft-close, handle aluminium premium. Ideal untuk dapur minimalis.',
    specs: [
      { label: 'Ukuran', val: '180 × 60 × 200 cm' },
      { label: 'Material', val: 'MDF Waterproof HPL' },
      { label: 'Engsel', val: 'Soft-close Blum' },
      { label: 'Handle', val: 'Aluminium Premium' },
      { label: 'Garansi', val: '2 Tahun' },
    ],
    variants: [
      { size: 'Putih Glossy 180cm', dim: '180×60×200 cm', price: 5800000, stock: true },
      { size: 'Grey Matte 180cm', dim: '180×60×200 cm', price: 5800000, stock: true },
      { size: 'Oak Wood 180cm', dim: '180×60×200 cm', price: 6200000, stock: true },
      { size: 'Putih Glossy 240cm', dim: '240×60×200 cm', price: 7500000, stock: false },
    ],
    isPromo: true,
  },
  {
    id: 23,
    name: 'Kursi Gaming Ergonomis Pro Series',
    category: 'kursi',
    material: 'fabric',
    images: [
      'assets/images/chair1.png',
      'assets/images/chair2.png',
      'assets/images/chair1.png',
      'assets/images/chair2.png',
    ],
    price: 3150000,
    priceOriginal: 3800000,
    badge: 'hot',
    badgeText: 'TERLARIS',
    rating: 4.9,
    ratingCount: 267,
    width: '70 cm',
    material_label: 'PU Leather',
    desc: 'Kursi gaming ergonomis dengan sandaran punggung dan kepala yang fully adjustable, armrest 4D, dan bantal lumbar support. Bahan PU leather premium breathable, tahan lama.',
    specs: [
      { label: 'Ukuran', val: '70 × 75 × 120-130 cm' },
      { label: 'Material', val: 'PU Leather Premium' },
      { label: 'Armrest', val: '4D Adjustable' },
      { label: 'Mekanisme', val: 'Full Tilt + Height Adj.' },
      { label: 'Garansi', val: '3 Tahun' },
    ],
    variants: [
      { size: 'Hitam + Merah', dim: '70×75×120-130 cm', price: 3150000, stock: true },
      { size: 'Hitam + Biru', dim: '70×75×120-130 cm', price: 3150000, stock: true },
      { size: 'Putih + Abu-abu', dim: '70×75×120-130 cm', price: 3250000, stock: true },
    ],
    isPromo: true,
  },
];

/* ── HERO SLIDES ─────────────────────────────────────────── */
const HERO_SLIDES = [
  {
    img: 'assets/images/hero_new.png',
    badge: 'Koleksi Terbaru 2025',
    title: 'Furniture Premium<br>untuk Rumah<br><em>Impian Anda</em>',
    sub: 'Ratusan pilihan sofa, meja, lemari, dan kursi berkualitas tinggi. Garansi 2 tahun, gratis ongkir se-Jawa.',
  },
  {
    img: 'assets/images/sofa1.png',
    badge: 'Promo Juni 2025',
    title: 'Diskon Hingga<br><em>40% OFF</em><br>Sofa Premium',
    sub: 'Dapatkan sofa idaman dengan harga terbaik. Stok terbatas — jangan sampai kehabisan!',
  },
  {
    img: 'assets/images/lemari1.png',
    badge: 'Koleksi Kayu Jati',
    title: 'Keindahan Kayu<br>Solid Pilihan<br><em>Pengrajin Terbaik</em>',
    sub: 'Dibuat dari kayu jati solid grade A oleh pengrajin berpengalaman 10+ tahun. Kualitas terjamin.',
  },
];

/* ── PROMO DATA ──────────────────────────────────────────── */
const PROMOS = [
  { id: 1, name: 'Sofa Premium 3-Seater', discount: '22%', img: 'assets/images/sofa1.png', newPrice: 4850000, oldPrice: 6200000 },
  { id: 3, name: 'Sofa Velvet 2-Seater', discount: '18%', img: 'assets/images/sofa3.png', newPrice: 5600000, oldPrice: 6800000 },
  { id: 13, name: 'Springbed Orthopedic Premium', discount: '22%', img: 'assets/images/sofa1.png', newPrice: 3750000, oldPrice: 4800000 },
  { id: 16, name: 'Rak Sepatu 6 Tingkat', discount: '24%', img: 'assets/images/rak1.png', newPrice: 650000, oldPrice: 850000 },
  { id: 9, name: 'Lemari 4 Pintu Sliding', discount: '17%', img: 'assets/images/lemari1.png', newPrice: 6500000, oldPrice: 7800000 },
  { id: 5, name: 'Kursi Ergonomis Mesh', discount: '16%', img: 'assets/images/chair2.png', newPrice: 2350000, oldPrice: 2800000 },
  { id: 8, name: 'Coffee Table Kayu + Besi', discount: '16%', img: 'assets/images/meja3.png', newPrice: 2100000, oldPrice: 2500000 },
  { id: 21, name: 'Sofa Bed Multifungsi 3-in-1', discount: '18%', img: 'assets/images/sofa2.png', newPrice: 3200000, oldPrice: 3900000 },
];

/* ── BLOG DATA ───────────────────────────────────────────── */
const BLOGS = [
  {
    cat: 'Tips Interior',
    title: '5 Tips Memilih Sofa yang Tepat untuk Ruang Tamu Anda',
    excerpt: 'Sofa adalah pusat ruang tamu. Pelajari cara memilih ukuran, material, dan gaya sofa yang sesuai dengan kebutuhan dan estetika rumah Anda.',
    img: 'assets/images/sofa2.png',
    date: '5 Jun 2025',
    readTime: '4 menit baca',
  },
  {
    cat: 'Panduan Material',
    title: 'Kayu Jati vs MDF: Mana yang Lebih Baik untuk Furniture Rumah?',
    excerpt: 'Bingung pilih furniture kayu jati solid atau MDF? Kami bandingkan dari segi ketahanan, harga, dan estetika agar Anda bisa memilih dengan tepat.',
    img: 'assets/images/chair1.png',
    date: '28 Mei 2025',
    readTime: '6 menit baca',
  },
  {
    cat: 'Inspirasi Desain',
    title: 'Tren Furnitur 2025: Gaya Japandi yang Kian Digemari di Indonesia',
    excerpt: 'Japandi — perpaduan Jepang dan Skandinavia — sedang jadi tren desain interior terpanas. Simak ciri khas dan cara mengaplikasikannya di rumah Anda.',
    img: 'assets/images/meja2.png',
    date: '20 Mei 2025',
    readTime: '5 menit baca',
  },
];

/* ── TESTI DATA ──────────────────────────────────────────── */
const TESTIS = [
  {
    name: 'Aulia Ramadhani',
    city: 'Jakarta Selatan',
    date: '2 Juni 2025',
    rating: 5,
    product: 'Sofa Premium Scandinavian · 3-Seater',
    text: '"Sofa paling nyaman yang pernah saya punya! Kualitas jahitan sangat rapi, busa tidak kempes setelah 6 bulan pemakaian. Pengiriman cepat dan tim pemasangnya profesional."',
    img: 'assets/images/testi_wanita1.png',
    featured: false,
  },
  {
    name: 'Budi Santoso',
    city: 'Bandung',
    date: '15 Mei 2025',
    rating: 5,
    product: 'Lemari 4 Pintu Sliding Mirror · Abu-abu HPL',
    text: '"Lemari sliding sangat memuaskan! Cermin besar, interior rapi, rel sliding mulus. Harga jauh di bawah toko offline dengan kualitas yang sama. Highly recommended untuk yang cari furniture premium tapi budget friendly."',
    img: 'assets/images/testi_pria1.png',
    featured: true,
  },
  {
    name: 'Citra Dewi',
    city: 'Surabaya',
    date: '3 Mei 2025',
    rating: 5,
    product: 'Set Meja Makan Marmer · 6 Kursi',
    text: '"Set meja makan marmer sudah 8 bulan, masih cantik seperti baru. Permukaan marmer anti noda, mudah dibersihkan. Kursinya juga nyaman untuk makan berjam-jam saat kumpul keluarga."',
    img: 'assets/images/testi_wanita2.png',
    featured: false,
  },
  {
    name: 'Dimas Pratama',
    city: 'Yogyakarta',
    date: '20 Apr 2025',
    rating: 5,
    product: 'Rak Serbaguna Industrial · 5 Tingkat',
    text: '"Rak industrialnya kuat banget, saya taruh koleksi buku yang cukup berat dan tidak goyah sama sekali. Finishing kayu pinus sangat bagus, serat kayu kelihatan natural. Pasti repeat order!"',
    img: 'assets/images/testi_pria2.png',
    featured: false,
  },
];

/* ── HELPERS ─────────────────────────────────────────────── */
const fmt = (n) => 'Rp ' + n.toLocaleString('id-ID');
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const WA_NUM = '6282335944394';
const waLink = (msg) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;

function stars(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

const CAT_LABELS = {
  sofa: '🛋️ Sofa',
  kursi: '🪑 Kursi',
  meja: '🪵 Meja',
  lemari: '🚪 Lemari',
  rak: '📚 Rak',
  kasur: '🛏️ Kasur',
  'rak-sepatu': '👟 Rak Sepatu',
};
function getCatLabel(cat) {
  return CAT_LABELS[cat] || cat.toUpperCase();
}

function badge(b, text) {
  if (!b) return '';
  return `<span class="badge badge--${b}">${text}</span>`;
}

function showToast(msg, duration = 3000) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/* ── HERO SLIDER ─────────────────────────────────────────── */
let heroIdx = 0, heroTimer = null;

function renderHero() {
  const wrap = $('#hero-slider');
  if (!wrap) return;
  wrap.innerHTML = HERO_SLIDES.map((s, i) => `
    <div class="hero__slide${i === 0 ? ' active' : ''}">
      <div class="hero__slide-bg">
        <img src="${s.img}" alt="${s.title.replace(/<[^>]+>/g, '')}" loading="${i === 0 ? 'eager' : 'lazy'}">
      </div>
      <div class="container">
        <div class="hero__content">
          <span class="hero__badge">${s.badge}</span>
          <h1 class="hero__title">${s.title}</h1>
          <p class="hero__subtitle">${s.sub}</p>
          <div class="hero__actions">
            <a href="#katalog" class="btn btn--primary btn--lg" id="hero-catalog-${i}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              Lihat Katalog
            </a>
            <a href="${waLink('Halo Sahabat Mebel, saya ingin tanya stok produk')}" target="_blank" rel="noopener" class="btn btn--whatsapp btn--lg" id="hero-wa-${i}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Tanya Stok via WA
            </a>
          </div>
          <div class="hero__trust">
            <div class="trust-item"><span class="trust-num">500+</span><span class="trust-label">Produk</span></div>
            <div class="trust-item"><span class="trust-num">10K+</span><span class="trust-label">Pelanggan</span></div>
            <div class="trust-item"><span class="trust-num">4.9★</span><span class="trust-label">Rating</span></div>
            <div class="trust-item"><span class="trust-num">2 Thn</span><span class="trust-label">Garansi</span></div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // dots
  const dotsWrap = $('#hero-dots');
  if (dotsWrap) {
    dotsWrap.innerHTML = HERO_SLIDES.map((_, i) =>
      `<button class="hero__dot${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Slide ${i+1}"></button>`
    ).join('');
    $$('.hero__dot').forEach(d => d.addEventListener('click', () => goSlide(+d.dataset.idx)));
  }

  startHeroTimer();
}

function goSlide(idx) {
  const slides = $$('.hero__slide');
  const dots = $$('.hero__dot');
  slides[heroIdx]?.classList.remove('active');
  dots[heroIdx]?.classList.remove('active');
  heroIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  slides[heroIdx]?.classList.add('active');
  dots[heroIdx]?.classList.add('active');
}

function startHeroTimer() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => goSlide(heroIdx + 1), 5000);
}

$('#hero-prev')?.addEventListener('click', () => { goSlide(heroIdx - 1); startHeroTimer(); });
$('#hero-next')?.addEventListener('click', () => { goSlide(heroIdx + 1); startHeroTimer(); });

/* ── CATALOG ─────────────────────────────────────────────── */
let activeFilters = { cat: 'semua', material: 'semua', maxPrice: 20000000 };
let activeSort = 'default';

function renderProducts() {
  const grid = $('#product-grid');
  if (!grid) return;

  let filtered = PRODUCTS.filter(p => {
    const catOk = activeFilters.cat === 'semua' || p.category === activeFilters.cat;
    const matOk = activeFilters.material === 'semua' || p.material === activeFilters.material;
    const priceOk = p.price <= activeFilters.maxPrice;
    return catOk && matOk && priceOk;
  });

  // sort
  if (activeSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (activeSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (activeSort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  if (activeSort === 'popular') filtered.sort((a, b) => b.ratingCount - a.ratingCount);

  // count
  const countEl = $('#catalog-count');
  if (countEl) countEl.textContent = `${filtered.length} produk ditemukan`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <h3>Produk tidak ditemukan</h3>
      <p>Coba ubah filter atau reset pencarian Anda.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal" data-id="${p.id}" role="button" tabindex="0" aria-label="Lihat ${p.name}">
      <div class="product-card__image-wrap">
        <img class="product-card__img" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <img class="product-card__img-alt" src="${p.images[1]}" alt="${p.name} sudut lain" loading="lazy">
        <div class="product-card__badges">
          ${p.badge ? badge(p.badge, p.badgeText) : ''}
        </div>
        <button class="product-card__wishlist" data-id="${p.id}" aria-label="Wishlist" type="button">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <div class="product-card__quickview">
          <button class="btn btn--outline-white btn--sm product-card__quickview-btn" data-id="${p.id}" type="button">👁 Quick View</button>
        </div>
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${getCatLabel(p.category)}</div>
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__meta">
          <span>📐 ${p.width}</span>
          <span>🪵 ${p.material_label}</span>
        </div>
        <div class="product-card__rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}</span>
          <span class="rating-count">${p.rating} (${p.ratingCount})</span>
        </div>
        <div class="product-card__price-row">
          <div class="price-block">
            <span class="price-current">${fmt(p.price)}</span>
            ${p.priceOriginal ? `<span class="price-original">${fmt(p.priceOriginal)}</span>` : ''}
          </div>
          <a href="${waLink(`Halo Sahabat Mebel, saya tertarik dengan ${p.name}. Apakah masih tersedia?`)}"
             target="_blank" rel="noopener" class="product-card__wa-btn" aria-label="Pesan via WhatsApp"
             data-wa="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
        </div>
        <button class="product-card__mobile-btn" data-id="${p.id}" type="button" aria-label="Lihat detail ${p.name}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          Lihat Detail
        </button>
      </div>
    </div>
  `).join('');

  $$('.product-card').forEach(card => {
    const id = +card.dataset.id;
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-wa]') || e.target.closest('.product-card__wishlist') || e.target.closest('.product-card__mobile-btn')) return;
      openModal(id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(id); }
    });
  });

  $$('.product-card__quickview-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(+btn.dataset.id);
    });
  });

  // Tombol Lihat Detail (mobile) — touchend untuk respon lebih cepat
  $$('.product-card__mobile-btn').forEach(btn => {
    let mbTapped = false;
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mbTapped = true;
      openModal(+btn.dataset.id);
      setTimeout(() => { mbTapped = false; }, 600);
    }, { passive: false });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!mbTapped) openModal(+btn.dataset.id);
    });
  });

  // Tombol WA di card — pastikan tidak bubble ke card click
  $$('.product-card__wa-btn').forEach(wa => {
    wa.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    wa.addEventListener('touchstart', (e) => {
      e.stopPropagation();
    }, { passive: true });
    wa.addEventListener('touchend', (e) => {
      e.stopPropagation();
      // biarkan browser navigasi ke href <a> secara natural
    }, { passive: true });
  });

  // Wishlist button
  $$('.product-card__wishlist').forEach(btn => {
    let wsTapped = false;
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      e.stopPropagation();
      wsTapped = true;
      btn.classList.toggle('active');
      showToast(btn.classList.contains('active') ? '❤️ Ditambahkan ke Wishlist!' : 'Dihapus dari Wishlist');
      setTimeout(() => { wsTapped = false; }, 600);
    }, { passive: false });
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (!wsTapped) {
        btn.classList.toggle('active');
        showToast(btn.classList.contains('active') ? '❤️ Ditambahkan ke Wishlist!' : 'Dihapus dari Wishlist');
      }
    });
  });

  // re-trigger reveal — dan langsung visible jika tidak terdeteksi
  observeReveal();
  // Fallback cepat: paksa semua visible dalam 500ms (bukan 1500ms)
  // untuk memastikan tombol filter & catalog bisa langsung diklik
  setTimeout(() => {
    $$('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
  }, 500);
}

function setupFilters() {
  // category chips
  $$('.filter-chip[data-cat]').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.filter-chip[data-cat]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilters.cat = chip.dataset.cat;
      renderProducts();
    });
  });

  // material chips
  $$('.filter-chip[data-mat]').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.filter-chip[data-mat]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilters.material = chip.dataset.mat;
      renderProducts();
    });
  });

  // price range
  const priceRange = $('#price-range');
  const priceDisplay = $('#price-display');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      const val = +priceRange.value;
      activeFilters.maxPrice = val;
      if (priceDisplay) priceDisplay.textContent = fmt(val);
      renderProducts();
    });
  }

  // reset
  $('#filter-reset')?.addEventListener('click', () => {
    activeFilters = { cat: 'semua', material: 'semua', maxPrice: 20000000 };
    if (priceRange) { priceRange.value = 20000000; }
    if (priceDisplay) priceDisplay.textContent = fmt(20000000);
    $$('.filter-chip').forEach(c => c.classList.remove('active'));
    $$('.filter-chip[data-cat="semua"], .filter-chip[data-mat="semua"]').forEach(c => c.classList.add('active'));
    renderProducts();
  });

  // sort
  const sortSel = $('#catalog-sort');
  if (sortSel) {
    sortSel.addEventListener('change', () => { activeSort = sortSel.value; renderProducts(); });
  }

  // filter toggle (mobile) — gunakan click BUKAN mouseover/hover
  const toggleBtn = $('#filter-toggle-btn');
  const sidebar = $('.filter-sidebar');
  if (toggleBtn && sidebar) {
    // Click event untuk mouse & touch
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      toggleBtn.innerHTML = sidebar.classList.contains('open')
        ? '✕ Tutup Filter'
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/></svg> Filter Produk`;
    });
    // Touch event khusus mobile untuk respons lebih cepat
    toggleBtn.addEventListener('touchstart', (e) => {
      e.stopPropagation();
    }, { passive: true });
  }
}

/* ── PRODUCT MODAL ───────────────────────────────────────── */
let modalActiveThumb = 0;

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  modalActiveThumb = 0;
  const overlay = $('#modal-overlay');
  if (!overlay) return;

  $('#modal-cat').textContent = p.category.toUpperCase();
  $('#modal-name').textContent = p.name;
  $('#modal-price').innerHTML = `${fmt(p.price)}${p.priceOriginal ? ` <del>${fmt(p.priceOriginal)}</del>` : ''}`;
  $('#modal-rating').innerHTML = `<span class="stars">${'★'.repeat(Math.round(p.rating))}</span><span class="rating-count">${p.rating} (${p.ratingCount} ulasan)</span>`;
  $('#modal-desc').textContent = p.desc;

  // thumbs
  const thumbsEl = $('#modal-thumbs');
  thumbsEl.innerHTML = p.images.map((img, i) => `
    <div class="modal__thumb${i === 0 ? ' active' : ''}" data-thumb="${i}">
      <img src="${img}" alt="${p.name} sudut ${i+1}" loading="lazy">
    </div>
  `).join('');
  $('#modal-main-img').src = p.images[0];
  $$('.modal__thumb').forEach(t => {
    t.addEventListener('click', () => {
      $$('.modal__thumb').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      $('#modal-main-img').src = p.images[+t.dataset.thumb];
    });
  });

  // specs
  $('#modal-specs').innerHTML = p.specs.map(s =>
    `<div class="spec-row"><span class="spec-label">${s.label}</span><span class="spec-val">${s.val}</span></div>`
  ).join('');

  // variants
  $('#modal-variants').innerHTML = `
    <p class="variant-table-title">Tabel Varian & Harga</p>
    <div class="variant-table-wrap">
      <table class="variant-table">
        <thead>
          <tr>
            <th>Varian / Warna</th>
            <th>Dimensi</th>
            <th>Harga</th>
            <th>Stok</th>
          </tr>
        </thead>
        <tbody>
          ${p.variants.map(v => `
            <tr>
              <td>${v.size}</td>
              <td>${v.dim}</td>
              <td class="variant-price">${fmt(v.price)}</td>
              <td>${v.stock ? '<span class="variant-stock-ok">✓ Tersedia</span>' : '<span class="variant-stock-no">Habis</span>'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  // WA button
  $('#modal-wa-btn').href = waLink(`Halo Sahabat Mebel, saya ingin memesan:\n\nProduk: ${p.name}\nHarga: ${fmt(p.price)}\n\nApakah stok masih tersedia?`);

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#modal-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// Modal close
function setupModalClose() {
  const closeBtn = $('#modal-close');
  const overlay  = $('#modal-overlay');

  const doClose = () => closeModal();

  closeBtn?.addEventListener('click', doClose);
  closeBtn?.addEventListener('touchend', (e) => { e.preventDefault(); doClose(); }, { passive: false });

  overlay?.addEventListener('click', e => {
    if (e.target === e.currentTarget) doClose();
  });
  overlay?.addEventListener('touchend', e => {
    if (e.target === e.currentTarget) { e.preventDefault(); doClose(); }
  }, { passive: false });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') doClose(); });
}
setupModalClose();

/* ── PROMO SECTION ───────────────────────────────────────── */
function renderPromos() {
  const grid = $('#promo-grid');
  if (!grid) return;
  grid.innerHTML = PROMOS.map(p => `
    <div class="promo-card" data-id="${p.id}" role="button" tabindex="0" style="cursor:pointer">
      <div class="promo-card__img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="promo-card__body">
        <div class="promo-card__discount">HEMAT ${p.discount}</div>
        <div class="promo-card__name">${p.name}</div>
        <div class="promo-card__prices">
          <span class="promo-card__new">${fmt(p.newPrice)}</span>
          <span class="promo-card__old">${fmt(p.oldPrice)}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Tambah event listener untuk klik & tap promo card
  $$('.promo-card').forEach(card => {
    const pid = +card.dataset.id;
    let pcTapped = false;
    card.addEventListener('touchend', (e) => {
      e.preventDefault();
      pcTapped = true;
      openModal(pid);
      setTimeout(() => { pcTapped = false; }, 600);
    }, { passive: false });
    card.addEventListener('click', () => {
      if (!pcTapped) openModal(pid);
    });
  });
}

/* ── COUNTDOWN TIMER ─────────────────────────────────────── */
function startCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 7);
  target.setHours(23, 59, 59, 0);

  function tick() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) { clearInterval(cdTimer); return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val).padStart(2, '0'); };
    set('cd-days', d); set('cd-hours', h); set('cd-mins', m); set('cd-secs', s);
  }
  tick();
  const cdTimer = setInterval(tick, 1000);
}

/* ── TESTIMONI ───────────────────────────────────────────── */
function renderTestis() {
  const grid = $('#testi-grid');
  if (!grid) return;
  grid.innerHTML = TESTIS.map((t, i) => `
    <div class="testi-card${t.featured ? ' testi-card--featured' : ''} reveal reveal-delay-${i+1}">
      <div class="testi-card__quote">"</div>
      <div class="testi-card__stars">${'★'.repeat(t.rating)}</div>
      <p class="testi-card__text">${t.text}</p>
      <span class="testi-card__product">${t.product}</span>
      <div class="testi-card__author">
        <div class="testi-avatar">
          <img src="${t.img}" alt="${t.name}" loading="lazy">
        </div>
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-meta">${t.city} · ${t.date}</div>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ── BLOG ────────────────────────────────────────────────── */
function renderBlogs() {
  const grid = $('#blog-grid');
  if (!grid) return;
  grid.innerHTML = BLOGS.map((b, i) => `
    <div class="blog-card reveal reveal-delay-${i+1}">
      <div class="blog-card__img">
        <img src="${b.img}" alt="${b.title}" loading="lazy">
      </div>
      <div class="blog-card__body">
        <span class="blog-card__cat">${b.cat}</span>
        <h3 class="blog-card__title">${b.title}</h3>
        <p class="blog-card__excerpt">${b.excerpt}</p>
        <div class="blog-card__footer">
          <span>${b.date}</span>
          <span>${b.readTime}</span>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ── SEARCH ──────────────────────────────────────────────── */
function setupSearch() {
  const input = $('#search-input');
  const dropdown = $('#search-dropdown');
  if (!input || !dropdown) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { dropdown.classList.remove('open'); return; }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 5);

    if (results.length === 0) { dropdown.classList.remove('open'); return; }
    dropdown.innerHTML = results.map(p => `
      <div class="search-result-item" data-id="${p.id}">
        <div class="search-result-img"><img src="${p.images[0]}" alt="${p.name}" loading="lazy"></div>
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-price">${fmt(p.price)}</div>
        </div>
      </div>
    `).join('');
    dropdown.classList.add('open');

    $$('.search-result-item', dropdown).forEach(item => {
      item.addEventListener('click', () => {
        openModal(+item.dataset.id);
        dropdown.classList.remove('open');
        input.value = '';
      });
    });
  });

  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { dropdown.classList.remove('open'); input.blur(); }
  });
}

/* ── NAVBAR ──────────────────────────────────────────────── */
function setupNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger-btn');
  const mobileNav = $('#mobile-nav');

  // sticky
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');
  }, { passive: true });

  // hamburger
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(hamburger.classList.contains('open')));
  });

  // close mobile nav on link click
  $$('#mobile-nav a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileNav?.classList.remove('open');
    });
  });

  // active nav link on scroll
  const sections = ['beranda', 'katalog', 'promo', 'blog', 'tentang', 'kontak'];
  const navLinks = $$('.navbar__links a, #mobile-nav a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(id => {
      const sec = document.getElementById(id);
      if (sec && window.scrollY >= sec.offsetTop - 120) current = id;
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
    });
  }, { passive: true });
}

/* ── SCROLL REVEAL ───────────────────────────────────────── */
let revealObserver = null;

function observeReveal() {
  if (revealObserver) revealObserver.disconnect();

  // Jika browser tidak mendukung IntersectionObserver, langsung visible semua
  if (!('IntersectionObserver' in window)) {
    $$('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px' });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  // Fallback: paksa semua .reveal menjadi visible setelah 500ms
  // agar elemen tidak terjebak invisible/unclickable di mobile
  setTimeout(() => {
    $$('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
  }, 500);
}

/* ── MOBILE BOTTOM NAV ───────────────────────────────────── */
function setupMobileNav() {
  const items = $$('.mobile-bottom-nav__item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

/* ── NEWSLETTER ──────────────────────────────────────────── */
function setupNewsletter() {
  const form = $('#newsletter-form');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input?.value) {
      showToast('✅ Terima kasih! Email Anda telah didaftarkan.');
      input.value = '';
    }
  });
}

/* ── SMOOTH SCROLL for internal anchors only ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    // Hanya scroll ke section internal, abaikan jika bukan fragment murni
    if (!href || href === '#' || href.startsWith('http')) return;
    // Jangan intercept jika ada target="_blank"
    if (a.getAttribute('target') === '_blank') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderProducts();
  setupFilters();
  renderPromos();
  renderTestis();
  renderBlogs();
  startCountdown();
  setupSearch();
  setupNavbar();
  setupMobileNav();
  setupNewsletter();
  observeReveal();

  // Lazy init modal buttons (hero buttons rendered dynamically)
  document.body.addEventListener('click', e => {
    if (e.target.classList.contains('btn--primary') && e.target.closest('.hero__slide')) {
      // handled by anchor
    }
  });
});
