// ================= KONFIGURASI FIREBASE REALTIME DATABASE =================
const FIREBASE_DB_URL = "https://cari-kos-banjarbaru-default-rtdb.asia-southeast1.firebasedatabase.app";

// ================= KOORDINAT 5 KECAMATAN DI BANJARBARU =================
const BJB_CENTERS = {
  all: { lat: -3.446, lng: 114.822, zoom: 12 },
  "Banjarbaru Utara": { lat: -3.441, lng: 114.841, zoom: 14 },
  "Banjarbaru Selatan": { lat: -3.447, lng: 114.841, zoom: 14 },
  "Landasan Ulin": { lat: -3.444, lng: 114.778, zoom: 13 },
  "Liang Anggang": { lat: -3.441, lng: 114.728, zoom: 13 },
  "Cempaka": { lat: -3.479, lng: 114.857, zoom: 13 }
};

// ================= DATA KAMPUS ACUAN KHUSUS BANJARBARU =================
const BJB_CAMPUSES = [
  { id: "stmik-bjb", nama: "STMIK Banjarbaru", singkat: "STMIK BJB", area: "Banjarbaru Utara", lat: -3.4408, lng: 114.8321 },
  { id: "uniska-bjb", nama: "UNISKA Kampus Banjarbaru", singkat: "UNISKA BJB", area: "Banjarbaru Utara", lat: -3.4415, lng: 114.8352 },
  { id: "ulm-bjb", nama: "ULM Kampus Banjarbaru", singkat: "ULM BJB", area: "Banjarbaru Selatan", lat: -3.4426, lng: 114.8465 },
  { id: "unbl", nama: "Universitas Borneo Lestari (UNBL)", singkat: "UNBL", area: "Banjarbaru Selatan", lat: -3.4518, lng: 114.8470 },
  { id: "poltekkes-bjb", nama: "Poltekkes Kemenkes (Kampus Banjarbaru)", singkat: "Poltekkes BJB", area: "Banjarbaru Selatan", lat: -3.4556, lng: 114.8458 },
  { id: "stikes-hb", nama: "STIKES Husada Borneo", singkat: "STIKES HB", area: "Landasan Ulin", lat: -3.4392, lng: 114.8122 },
  { id: "stai-alfalah", nama: "STAI Al-Falah Banjarbaru", singkat: "STAI Al-Falah", area: "Liang Anggang", lat: -3.4418, lng: 114.7495 }
];

// ================= 12 DATA KOS AWAL KHUSUS BANJARBARU =================
const DEFAULT_KOSTS = [
  {
    id: 401,
    nama: "Kos Loktabat Executive",
    pemilik: "Ibu Hj. Rahmah",
    kota: "Banjarbaru Utara",
    tipe: "Putri",
    lokasi: "Jl. RO Ulin, Loktabat Utara, Banjarbaru",
    harga: 1350000,
    hargaCoret: 1500000,
    rating: 4.9,
    ulasan: 42,
    totalKamar: 14,
    sisaKamar: 2,
    lat: -3.4378,
    lng: 114.8305,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Kasur Springbed", "Lemari Pakaian", "CCTV", "Akses 24 Jam", "Parkir Motor"],
    peraturan: ["Khusus putri / mahasiswi / karyawati", "Tamu lawan jenis hanya di ruang tamu", "Bebas jam malam dengan kartu akses"],
    deskripsi: "Kos eksklusif di pusat Loktabat Utara, sangat dekat ke STMIK Banjarbaru, UNISKA Banjarbaru, dan Q Mall. Aman dengan CCTV 24 jam.",
    whatsapp: "6281251001001",
    fotos: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 402,
    nama: "Kos Mahasiswa A. Yani KM 33",
    pemilik: "Pak M. Yusuf",
    kota: "Banjarbaru Selatan",
    tipe: "Putra",
    lokasi: "Jl. A. Yani KM 33, Loktabat Selatan, Banjarbaru",
    harga: 900000,
    hargaCoret: 1000000,
    rating: 4.8,
    ulasan: 37,
    totalKamar: 16,
    sisaKamar: 3,
    lat: -3.4419,
    lng: 114.8336,
    fasilitas: ["WiFi", "KM Dalam", "Meja Belajar", "Kasur Springbed", "Parkir Motor", "Akses 24 Jam", "CCTV"],
    peraturan: ["Khusus mahasiswa & pekerja pria", "WiFi fiber 50 Mbps khusus penghuni", "Dekat warung makan dan fotokopian"],
    deskripsi: "Hanya 3 menit jalan kaki ke STMIK Banjarbaru dan UNISKA Banjarbaru. Cocok untuk mahasiswa yang butuh akses kampus super cepat.",
    whatsapp: "6281251001002",
    fotos: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 403,
    nama: "Borneo Urban Co-Living Komet",
    pemilik: "Pak Hendra Wijaya",
    kota: "Banjarbaru Utara",
    tipe: "Putra",
    lokasi: "Jl. Panglima Batur / A. Yani KM 34, Komet, Banjarbaru",
    harga: 1650000,
    hargaCoret: 1800000,
    rating: 4.9,
    ulasan: 54,
    totalKamar: 20,
    sisaKamar: 3,
    lat: -3.4426,
    lng: 114.8388,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Water Heater", "Parkir Mobil", "CCTV", "Akses 24 Jam", "Meja Belajar"],
    peraturan: ["Dilarang merokok di dalam kamar", "Gratis bersih kamar 2x sebulan", "Listrik token masing-masing kamar"],
    deskripsi: "Co-living modern di Komet tepat di tengah antara STMIK, UNISKA, dan ULM Banjarbaru. Dilengkapi coworking lounge dan parkir mobil luas.",
    whatsapp: "6281251001003",
    fotos: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 404,
    nama: "Griya Unlam KM 36 Banjarbaru",
    pemilik: "Ibu Siti Aminah",
    kota: "Banjarbaru Selatan",
    tipe: "Putri",
    lokasi: "Jl. A. Yani KM 36, Sungai Besar, Banjarbaru",
    harga: 1050000,
    hargaCoret: null,
    rating: 4.8,
    ulasan: 48,
    totalKamar: 18,
    sisaKamar: 2,
    lat: -3.4442,
    lng: 114.8485,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Meja Belajar", "Lemari Pakaian", "Dapur Bersama", "CCTV"],
    peraturan: ["Khusus mahasiswi ULM dan sekitarnya", "Tersedia dapur & kulkas bersama", "Gerbang tutup jam 22.30 WITA"],
    deskripsi: "Sangat dekat gerbang ULM Kampus Banjarbaru (bisa jalan kaki). Lingkungan aman, tenang, dan banyak pilihan kuliner mahasiswa.",
    whatsapp: "6281251001004",
    fotos: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 405,
    nama: "Kos Mentaos Asri Syariah",
    pemilik: "Ibu Norhasanah",
    kota: "Banjarbaru Utara",
    tipe: "Putri",
    lokasi: "Jl. Karang Rejo, Mentaos, Banjarbaru",
    harga: 950000,
    hargaCoret: 1100000,
    rating: 4.7,
    ulasan: 31,
    totalKamar: 14,
    sisaKamar: 2,
    lat: -3.4352,
    lng: 114.8394,
    fasilitas: ["WiFi", "KM Dalam", "Kasur Springbed", "Lemari Pakaian", "Dapur Bersama", "Kulkas Umum", "CCTV"],
    peraturan: ["Khusus mahasiswi / karyawati muslimah", "Jam bertamu maksimal 21.30 WITA", "Air PDAM lancar 24 jam"],
    deskripsi: "Kos putri syariah yang tenang dekat Lapangan Murjani, UNISKA Banjarbaru, dan RSUD Idaman lama. Bebas banjir dan asri.",
    whatsapp: "6281251001005",
    fotos: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 406,
    nama: "Wisma Putra Sungai Ulin",
    pemilik: "Pak Budi Santoso",
    kota: "Banjarbaru Utara",
    tipe: "Putra",
    lokasi: "Jl. Ir. PM Noor, Sungai Ulin, Banjarbaru",
    harga: 850000,
    hargaCoret: null,
    rating: 4.6,
    ulasan: 29,
    totalKamar: 16,
    sisaKamar: 4,
    lat: -3.4488,
    lng: 114.8565,
    fasilitas: ["WiFi", "KM Dalam", "Kasur Springbed", "Parkir Motor", "Dapur Bersama", "Akses 24 Jam"],
    peraturan: ["Menjaga ketenangan di atas jam 22.00 WITA", "Harga sudah termasuk air PDAM dan WiFi", "Wajib menyerahkan fotokopi KTP"],
    deskripsi: "Kos putra ramah kantong mahasiswa di Sungai Ulin, sekitar 4 menit motor ke ULM Banjarbaru. Dekat laundry dan warung makan.",
    whatsapp: "6281251001006",
    fotos: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 407,
    nama: "Kos Kemuning Residence",
    pemilik: "Pak Fajar Hidayat",
    kota: "Banjarbaru Selatan",
    tipe: "Campur",
    lokasi: "Jl. Kemuning, Guntung Paikat, Banjarbaru",
    harga: 1450000,
    hargaCoret: 1600000,
    rating: 4.8,
    ulasan: 33,
    totalKamar: 12,
    sisaKamar: 2,
    lat: -3.4492,
    lng: 114.8415,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Parkir Mobil", "CCTV", "Akses 24 Jam", "Laundry"],
    peraturan: ["Lantai putra dan putri terpisah", "Pasutri wajib melampirkan buku nikah", "Parkir aman berpintu pagar"],
    deskripsi: "Lokasi favorit di Kemuning Guntung Paikat, dekat ULM Banjarbaru, UNBL, dan Poltekkes. Bangunan baru dan bersih.",
    whatsapp: "6281251001007",
    fotos: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 408,
    nama: "Griya Cokrokusumo Poltekkes",
    pemilik: "Ibu Yuliana",
    kota: "Banjarbaru Selatan",
    tipe: "Putri",
    lokasi: "Jl. Mistar Cokrokusumo, Sungai Besar, Banjarbaru",
    harga: 1150000,
    hargaCoret: 1250000,
    rating: 4.9,
    ulasan: 26,
    totalKamar: 12,
    sisaKamar: 3,
    lat: -3.4545,
    lng: 114.8468,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Meja Belajar", "Lemari Pakaian", "Dapur Bersama", "Parkir Motor"],
    peraturan: ["Khusus mahasiswi Poltekkes, UNBL, dan karyawati", "Lingkungan tenang untuk belajar"],
    deskripsi: "Selangkah dari Poltekkes Kemenkes Banjarbaru dan Universitas Borneo Lestari (UNBL). Akses mudah ke Jl. Trikora dan pusat kota.",
    whatsapp: "6281251001008",
    fotos: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 409,
    nama: "Paviliun Bandara Residence",
    pemilik: "Ibu Ratna Sari",
    kota: "Landasan Ulin",
    tipe: "Campur",
    lokasi: "Jl. Kasturi, Landasan Ulin Timur, Banjarbaru",
    harga: 1850000,
    hargaCoret: 2050000,
    rating: 4.8,
    ulasan: 31,
    totalKamar: 10,
    sisaKamar: 1,
    lat: -3.4418,
    lng: 114.7735,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Water Heater", "Parkir Mobil", "CCTV", "Kulkas Umum", "Akses 24 Jam"],
    peraturan: ["Pasutri wajib melampirkan buku nikah", "Bebas banjir dan tersedia penjaga 24 jam", "Parkir mobil 1 slot per kamar"],
    deskripsi: "Hunian tipe studio luas 7 menit ke Bandara Syamsudin Noor. Cocok untuk pekerja bandara, profesional, maupun pasangan muda.",
    whatsapp: "6281251001009",
    fotos: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 410,
    nama: "Kos Guntung Manggis Mandiri",
    pemilik: "Pak Ahmad Fauzi",
    kota: "Landasan Ulin",
    tipe: "Putra",
    lokasi: "Jl. Guntung Manggis / A. Yani KM 30, Landasan Ulin",
    harga: 950000,
    hargaCoret: null,
    rating: 4.7,
    ulasan: 22,
    totalKamar: 15,
    sisaKamar: 3,
    lat: -3.4410,
    lng: 114.8105,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Parkir Motor", "Dapur Bersama", "Akses 24 Jam"],
    peraturan: ["Khusus mahasiswa & pekerja pria", "Wajib menjaga kebersihan area parkir"],
    deskripsi: "Dekat STIKES Husada Borneo dan akses cepat ke Jl. Trikora maupun STMIK Banjarbaru. Kamar luas dengan sirkulasi udara baik.",
    whatsapp: "6281251001010",
    fotos: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 411,
    nama: "Wisma Liang Anggang Harmoni",
    pemilik: "Pak Syahrani",
    kota: "Liang Anggang",
    tipe: "Putra",
    lokasi: "Jl. A. Yani KM 22, Landasan Ulin Barat, Liang Anggang",
    harga: 800000,
    hargaCoret: 900000,
    rating: 4.6,
    ulasan: 19,
    totalKamar: 14,
    sisaKamar: 4,
    lat: -3.4402,
    lng: 114.7455,
    fasilitas: ["WiFi", "KM Dalam", "Parkir Motor", "Akses 24 Jam", "Dapur Bersama", "CCTV"],
    peraturan: ["Khusus pria pekerja atau mahasiswa", "Parkir gerbang terkunci rapi di malam hari"],
    deskripsi: "Dekat STAI Al-Falah Banjarbaru dan jalur utama Jl. A. Yani menuju Banjarmasin maupun Bandara. Harga sangat ekonomis.",
    whatsapp: "6281251001011",
    fotos: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 412,
    nama: "Kos Palam Perkantoran Cempaka",
    pemilik: "Pak Suryadi",
    kota: "Cempaka",
    tipe: "Campur",
    lokasi: "Jl. Aneka Tambang, Palam, Kec. Cempaka, Banjarbaru",
    harga: 1250000,
    hargaCoret: 1400000,
    rating: 4.8,
    ulasan: 24,
    totalKamar: 12,
    sisaKamar: 3,
    lat: -3.4745,
    lng: 114.8535,
    fasilitas: ["AC", "WiFi", "KM Dalam", "Parkir Mobil", "Parkir Motor", "CCTV", "Akses 24 Jam"],
    peraturan: ["Cocok untuk ASN Perkantoran Pemprov Kalsel & mahasiswa", "Lingkungan aman dan bebas bising"],
    deskripsi: "Sangat dekat kawasan Perkantoran Pemprov Kalsel (Palam), RSUD Idaman Banjarbaru, serta akses cepat ke Poltekkes dan UNBL.",
    whatsapp: "6281251001012",
    fotos: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: "BK-2026-01",
    kostId: 402,
    kostNama: "Kos Mahasiswa A. Yani KM 33",
    kostWa: "6281251001002",
    penyewa: "Rizky Pratama",
    noHpPenyewa: "085248112233",
    tanggalMasuk: "2027-01-05",
    durasi: 3,
    total: 2565000,
    status: "Menunggu"
  }
];

// ================= STORAGE CACHE LOKAL (FAVORIT & BACKUP OFFLINE) =================
const KEY_KOSTS_CACHE = "carikos_bjb_fb_kosts_cache";
const KEY_FAVS = "carikos_bjb_fb_favs";
const KEY_BOOKINGS_CACHE = "carikos_bjb_fb_bookings_cache";

// ================= STATE =================
let kosts = loadJSON(KEY_KOSTS_CACHE, DEFAULT_KOSTS);
let favorites = loadJSON(KEY_FAVS, [401, 404]);
let bookings = loadJSON(KEY_BOOKINGS_CACHE, DEFAULT_BOOKINGS);

let activeRole = "seeker";
let activeView = "view-explore";
let selectedFacilities = [];
let onlyNearCampus = false;
let activeMapCity = "all";
let activeMapCampus = "all";

let mapInstance = null;
let mapMarkers = [];
let campusMarkers = [];
let mapCampusCircle = null;

let pickerMapInstance = null;
let pickerMarker = null;
let revChartInstance = null;
let occChartInstance = null;

let modalPhotos = [];
let modalCustomFacilities = [];

// ================= FIREBASE REST API HELPERS =================
async function fbRequest(path, method = "GET", body = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" }
  };
  if (body !== null) opts.body = JSON.stringify(body);
  const res = await fetch(`${FIREBASE_DB_URL}/${path}.json`, opts);
  if (!res.ok) throw new Error(`Firebase HTTP ${res.status}`);
  return res.json();
}

function normalizeKost(k) {
  return {
    ...k,
    id: Number(k.id),
    harga: Number(k.harga || 0),
    hargaCoret: k.hargaCoret ? Number(k.hargaCoret) : null,
    rating: Number(k.rating || 4.9),
    ulasan: Number(k.ulasan || 1),
    totalKamar: Number(k.totalKamar || 10),
    sisaKamar: Number(k.sisaKamar ?? 0),
    lat: Number(k.lat || BJB_CENTERS["Banjarbaru Utara"].lat),
    lng: Number(k.lng || BJB_CENTERS["Banjarbaru Utara"].lng),
    fasilitas: Array.isArray(k.fasilitas)
      ? k.fasilitas
      : k.fasilitas
      ? Object.values(k.fasilitas)
      : ["WiFi", "KM Dalam"],
    peraturan: Array.isArray(k.peraturan)
      ? k.peraturan
      : k.peraturan
      ? Object.values(k.peraturan)
      : [],
    fotos: Array.isArray(k.fotos)
      ? k.fotos
      : k.fotos
      ? Object.values(k.fotos)
      : ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"]
  };
}

function sortKostsOrder(arr) {
  return arr.sort((a, b) => {
    const aNew = a.id > 1000000;
    const bNew = b.id > 1000000;
    if (aNew && bNew) return b.id - a.id; // Kos baru di paling atas
    if (aNew) return -1;
    if (bNew) return 1;
    return a.id - b.id; // Kos bawaan urut rapi 401..412
  });
}

async function seedDefaultDataToFirebase() {
  const kostsObj = {};
  DEFAULT_KOSTS.forEach((k) => {
    kostsObj[`k_${k.id}`] = k;
  });

  const bookingsObj = {};
  DEFAULT_BOOKINGS.forEach((b) => {
    bookingsObj[b.id] = b;
  });

  await Promise.all([
    fbRequest("kosts", "PUT", kostsObj),
    fbRequest("bookings", "PUT", bookingsObj),
    fbRequest("initialized", "PUT", true)
  ]);
}

async function syncFromFirebase(showErrorToast = false) {
  try {
    const [initialized, kostsData, bookingsData] = await Promise.all([
      fbRequest("initialized"),
      fbRequest("kosts"),
      fbRequest("bookings")
    ]);

    if (!initialized && !kostsData) {
      await seedDefaultDataToFirebase();
      kosts = JSON.parse(JSON.stringify(DEFAULT_KOSTS));
      bookings = JSON.parse(JSON.stringify(DEFAULT_BOOKINGS));
    } else {
      const parsedKosts = kostsData ? Object.values(kostsData).filter(Boolean).map(normalizeKost) : [];
      kosts = sortKostsOrder(parsedKosts);

      const parsedBookings = bookingsData ? Object.values(bookingsData).filter(Boolean) : [];
      bookings = parsedBookings.sort((a, b) => String(b.id).localeCompare(String(a.id)));
    }

    saveLocalCache();
    updateBadges();
    refreshActiveView();
  } catch (err) {
    console.error("Gagal sinkronisasi Firebase:", err);
    if (showErrorToast) {
      showToast("Gagal sinkron ke Firebase. Pastikan internet aktif & mode test belum kedaluwarsa.");
    }
  }
}

function refreshActiveView() {
  if (activeView === "view-explore") renderExplore();
  if (activeView === "view-map") initOrUpdateMap();
  if (activeView === "view-favorites") renderFavorites();
  if (activeView === "view-bookings") renderSeekerBookings();
  if (activeView === "view-owner-dashboard") renderOwnerDashboard();
  if (activeView === "view-owner-properties") renderOwnerProperties();
  if (activeView === "view-owner-requests") renderOwnerRequests();
}

// ================= HELPERS JARAK KAMPUS (HAVERSINE) =================
function calcDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const straightKm = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return straightKm * 1.2;
}

function formatDistance(km) {
  if (km < 1) return `${Math.max(50, Math.round(km * 1000))} m`;
  return `${km.toFixed(1)} km`;
}

function estimateTravelTime(km) {
  if (km <= 0.65) {
    const mnt = Math.max(2, Math.round(km * 12));
    return `~${mnt} mnt jalan kaki`;
  }
  const mnt = Math.max(2, Math.round(km * 2.4));
  return `~${mnt} mnt motor`;
}

function getCampusReference(kost, campusId = "all") {
  if (campusId && campusId !== "all") {
    const campus = BJB_CAMPUSES.find((c) => c.id === campusId);
    if (campus) {
      const km = calcDistanceKm(kost.lat, kost.lng, campus.lat, campus.lng);
      return { campus, km };
    }
  }
  let best = null;
  for (const campus of BJB_CAMPUSES) {
    const km = calcDistanceKm(kost.lat, kost.lng, campus.lat, campus.lng);
    if (!best || km < best.km) best = { campus, km };
  }
  return best;
}

function getNearestCampusesForPoint(lat, lng, limit = 3) {
  return BJB_CAMPUSES.map((campus) => ({
    campus,
    km: calcDistanceKm(lat, lng, campus.lat, campus.lng)
  }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}

// ================= HELPERS UMUM =================
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return JSON.parse(JSON.stringify(fallback));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveLocalCache() {
  try {
    localStorage.setItem(KEY_KOSTS_CACHE, JSON.stringify(kosts));
    localStorage.setItem(KEY_FAVS, JSON.stringify(favorites));
    localStorage.setItem(KEY_BOOKINGS_CACHE, JSON.stringify(bookings));
  } catch (err) {
    // Abaikan jika cache lokal penuh karena data utama aman di Firebase
  }
}

function rupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function shortPrice(num) {
  if (num >= 1000000) return "Rp " + (num / 1000000).toFixed(2).replace(/\.00$/, "").replace(/0$/, "") + " jt";
  return "Rp " + Math.round(num / 1000) + " rb";
}

function normalizeWa(phone) {
  let clean = String(phone || "").replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) clean = "62" + clean.slice(1);
  if (clean && !clean.startsWith("62")) clean = "62" + clean;
  return clean || "6281234567890";
}

function getMainPhoto(kost) {
  if (Array.isArray(kost.fotos) && kost.fotos.length > 0) return kost.fotos[0];
  return "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80";
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 720;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.65));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function populateCampusSelects() {
  const filterCampus = document.getElementById("filterCampus");
  const mapCampusFocus = document.getElementById("mapCampusFocus");

  BJB_CAMPUSES.forEach((c) => {
    const opt1 = document.createElement("option");
    opt1.value = c.id;
    opt1.textContent = `${c.nama} (${c.area})`;
    filterCampus.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = c.id;
    opt2.textContent = `🎓 ${c.nama}`;
    mapCampusFocus.appendChild(opt2);
  });
}

// ================= NAVIGATION & ROLE =================
function updateBadges() {
  document.getElementById("badgeFav").textContent = favorites.length;
  document.getElementById("badgeBooking").textContent = bookings.length;
  const pendingCount = bookings.filter((b) => b.status === "Menunggu").length;
  document.getElementById("badgeOwnerReq").textContent = pendingCount;
}

window.switchView = function (viewId) {
  activeView = viewId;
  document.querySelectorAll(".view-section").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewId);
  });

  closeMobileSidebar();
  refreshActiveView();
  // Ambil data terbaru secara senyap agar selalu sinkron antar perangkat
  syncFromFirebase(false);
};

function switchRole(role) {
  activeRole = role;
  const isOwner = role === "owner";

  document.getElementById("btnRoleSeeker").classList.toggle("active", !isOwner);
  document.getElementById("btnRoleOwner").classList.toggle("active", isOwner);
  document.getElementById("navSeeker").classList.toggle("hidden", isOwner);
  document.getElementById("navOwner").classList.toggle("hidden", !isOwner);
  document.getElementById("btnAddKostTop").classList.toggle("hidden", !isOwner);
  document.getElementById("btnQuickRoleTop").textContent = isOwner ? "Kembali ke Pencari" : "Buka Panel Pemilik";
  document.getElementById("sidebarUserRole").textContent = isOwner ? "Pemilik Kos" : "Pencari Kos";

  switchView(isOwner ? "view-owner-dashboard" : "view-explore");
  showToast(isOwner ? "Masuk ke Dashboard Pemilik Kos" : "Masuk ke Mode Pencari Kos");
}

// ================= CARD RENDERER =================
function createKostCardHTML(kost, refCampusId = "all") {
  const isFav = favorites.includes(kost.id);
  const fotos = Array.isArray(kost.fotos) && kost.fotos.length ? kost.fotos : [getMainPhoto(kost)];
  const distInfo = getCampusReference(kost, refCampusId);
  const isFar = distInfo.km > 3;

  return `
    <article class="kost-card" onclick="openDetailDrawer(${kost.id})">
      <div class="card-media">
        <img src="${fotos[0]}" alt="${kost.nama}" loading="lazy" />
        <span class="badge-city">📍 ${kost.kota}</span>
        ${fotos.length > 1 ? `<span class="photo-count-badge">📷 ${fotos.length} Foto</span>` : ""}
        <button type="button" class="fav-icon-btn" onclick="event.stopPropagation(); toggleFavorite(${kost.id})" title="Simpan ke Favorit">
          ${isFav ? "❤️" : "🤍"}
        </button>
      </div>
      <div class="card-content">
        <div class="card-top-meta">
          <span class="type-badge ${kost.tipe}">${kost.tipe}</span>
          <span class="rooms-badge">${kost.sisaKamar > 0 ? `Sisa ${kost.sisaKamar} kamar` : "Penuh"}</span>
          <span class="rating-pill">⭐ ${kost.rating}</span>
        </div>
        <h3 class="card-title">${kost.nama}</h3>
        <div class="card-loc">${kost.lokasi}</div>

        <div class="campus-dist-badge ${isFar ? "far" : ""}">
          🎓 ${formatDistance(distInfo.km)} dari ${distInfo.campus.singkat} (${estimateTravelTime(distInfo.km)})
        </div>

        <div class="fac-tags">
          ${kost.fasilitas.slice(0, 4).map((f) => `<span class="fac-tag">${f}</span>`).join("")}
          ${kost.fasilitas.length > 4 ? `<span class="fac-tag">+${kost.fasilitas.length - 4}</span>` : ""}
        </div>
        <div class="card-bottom">
          <div class="price-block">
            ${kost.hargaCoret ? `<span class="old-price">${rupiah(kost.hargaCoret)}</span>` : ""}
            <div class="main-price">${rupiah(kost.harga)} <span>/bln</span></div>
          </div>
          <button type="button" class="btn-secondary" onclick="event.stopPropagation(); openDetailDrawer(${kost.id})">Lihat Detail</button>
        </div>
      </div>
    </article>
  `;
}

// ================= VIEW 1: EXPLORE =================
function getFilteredKosts() {
  const q = document.getElementById("globalSearch").value.trim().toLowerCase();
  const area = document.getElementById("filterCity").value;
  const type = document.getElementById("filterType").value;
  const maxPrice = document.getElementById("filterPrice").value;
  const sort = document.getElementById("filterSort").value;
  const campusId = document.getElementById("filterCampus").value;
  const radiusVal = document.getElementById("filterRadius").value;

  const maxRadiusKm = onlyNearCampus
    ? radiusVal !== "all"
      ? Math.min(2, Number(radiusVal))
      : 2
    : radiusVal !== "all"
    ? Number(radiusVal)
    : null;

  let list = kosts.filter((k) => {
    const distInfo = getCampusReference(k, campusId);
    const matchSearch =
      !q ||
      k.nama.toLowerCase().includes(q) ||
      k.kota.toLowerCase().includes(q) ||
      k.lokasi.toLowerCase().includes(q) ||
      distInfo.campus.nama.toLowerCase().includes(q) ||
      k.fasilitas.some((f) => f.toLowerCase().includes(q));
    const matchArea = area === "all" || k.kota === area;
    const matchType = type === "all" || k.tipe === type;

    let matchPrice = true;
    if (maxPrice !== "all") {
      if (maxPrice.includes("-")) {
        const [minP, maxP] = maxPrice.split("-").map(Number);
        matchPrice = k.harga >= minP && k.harga <= maxP;
      } else {
        matchPrice = k.harga <= Number(maxPrice);
      }
    }

    const matchFac = selectedFacilities.every((sf) => k.fasilitas.includes(sf));
    const matchRadius = maxRadiusKm === null || distInfo.km <= maxRadiusKm;

    return matchSearch && matchArea && matchType && matchPrice && matchFac && matchRadius;
  });

  if (sort === "nearest") {
    list.sort((a, b) => getCampusReference(a, campusId).km - getCampusReference(b, campusId).km);
  } else if (sort === "cheapest") {
    list.sort((a, b) => a.harga - b.harga);
  } else if (sort === "expensive") {
    list.sort((a, b) => b.harga - a.harga);
  } else if (sort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  }

  return { list, campusId };
}

function renderExplore() {
  const { list, campusId } = getFilteredKosts();
  document.getElementById("exploreCount").textContent = `${list.length} Kos ditemukan`;
  const grid = document.getElementById("kostGrid");

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-box">
        <h3>Belum ada kos di radius / filter ini</h3>
        <p style="margin:6px 0 14px;">Coba perbesar radius jarak kampus (misal ≤ 3 km atau ≤ 5 km) atau reset filter.</p>
        <button type="button" class="btn-primary" onclick="resetAllFilters()">Reset Semua Filter</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((k) => createKostCardHTML(k, campusId)).join("");
}

window.resetAllFilters = function () {
  document.getElementById("globalSearch").value = "";
  document.getElementById("filterCity").value = "all";
  document.getElementById("filterType").value = "all";
  document.getElementById("filterPrice").value = "all";
  document.getElementById("filterSort").value = "recommended";
  document.getElementById("filterCampus").value = "all";
  document.getElementById("filterRadius").value = "all";
  onlyNearCampus = false;
  document.getElementById("btnQuickNearCampus").classList.remove("active");
  selectedFacilities = [];
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  renderExplore();
};

// ================= VIEW 2: PETA INTERAKTIF BANJARBARU =================
function initOrUpdateMap() {
  const mapEl = document.getElementById("fullMap");
  if (typeof L === "undefined") {
    mapEl.innerHTML = `<div class="empty-box" style="margin:24px;"><h3>Peta membutuhkan koneksi internet</h3><p>Pastikan koneksi internet aktif lalu muat ulang halaman.</p></div>`;
    return;
  }

  if (!mapInstance) {
    const c = BJB_CENTERS.all;
    mapInstance = L.map("fullMap").setView([c.lat, c.lng], c.zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(mapInstance);
  }

  mapMarkers.forEach((m) => mapInstance.removeLayer(m));
  campusMarkers.forEach((m) => mapInstance.removeLayer(m));
  if (mapCampusCircle) {
    mapInstance.removeLayer(mapCampusCircle);
    mapCampusCircle = null;
  }
  mapMarkers = [];
  campusMarkers = [];

  BJB_CAMPUSES.forEach((c) => {
    const nearCount = kosts.filter((k) => calcDistanceKm(k.lat, k.lng, c.lat, c.lng) <= 2).length;
    const icon = L.divIcon({
      className: "custom-campus-marker",
      html: `<div class="campus-pin">🎓 ${c.singkat}</div>`,
      iconSize: [115, 28],
      iconAnchor: [57, 14]
    });
    const marker = L.marker([c.lat, c.lng], { icon, zIndexOffset: 500 })
      .addTo(mapInstance)
      .bindPopup(
        `<div class="map-popup">
          <h4>🎓 ${c.nama}</h4>
          <p>${c.area}, Banjarbaru</p>
          <div class="map-popup-dist">${nearCount} kos dalam radius ≤ 2 km</div>
          <button type="button" class="btn-primary" onclick="filterByCampusFromMap('${c.id}')">Lihat Kos Terdekat</button>
        </div>`
      );
    campusMarkers.push(marker);
  });

  const filtered = activeMapCity === "all" ? kosts : kosts.filter((k) => k.kota === activeMapCity);
  filtered.forEach((k) => {
    if (!k.lat || !k.lng) return;
    const distInfo = getCampusReference(k, activeMapCampus);
    const icon = L.divIcon({
      className: "custom-price-marker",
      html: `<div class="price-pin">${shortPrice(k.harga)}</div>`,
      iconSize: [92, 32],
      iconAnchor: [46, 16]
    });

    const popupHtml = `
      <div class="map-popup">
        <img src="${getMainPhoto(k)}" alt="${k.nama}" />
        <h4>${k.nama}</h4>
        <p>${k.tipe} • ${k.kota} • Sisa ${k.sisaKamar} kamar</p>
        <div class="map-popup-dist">🎓 ${formatDistance(distInfo.km)} dari ${distInfo.campus.singkat} (${estimateTravelTime(distInfo.km)})</div>
        <div class="map-popup-price">${rupiah(k.harga)} / bln</div>
        <button type="button" class="btn-primary" onclick="openDetailDrawer(${k.id})">Lihat Detail & Sewa</button>
      </div>
    `;

    const marker = L.marker([k.lat, k.lng], { icon }).addTo(mapInstance).bindPopup(popupHtml);
    mapMarkers.push(marker);
  });

  if (activeMapCampus !== "all") {
    const c = BJB_CAMPUSES.find((item) => item.id === activeMapCampus);
    if (c) {
      mapCampusCircle = L.circle([c.lat, c.lng], {
        radius: 2000,
        color: "#4f46e5",
        fillColor: "#6366f1",
        fillOpacity: 0.12,
        dashArray: "6 6",
        weight: 2
      }).addTo(mapInstance);
      mapInstance.setView([c.lat, c.lng], 14);
    }
  } else {
    const target = BJB_CENTERS[activeMapCity] || BJB_CENTERS.all;
    mapInstance.setView([target.lat, target.lng], target.zoom);
  }

  setTimeout(() => mapInstance.invalidateSize(), 200);
}

window.filterByCampusFromMap = function (campusId) {
  document.getElementById("filterCampus").value = campusId;
  document.getElementById("filterRadius").value = "3";
  document.getElementById("filterSort").value = "nearest";
  document.getElementById("filterCity").value = "all";
  switchView("view-explore");
  showToast("Menampilkan kos terdekat dari kampus pilihanmu");
};

// ================= VIEW 3: FAVORIT =================
function renderFavorites() {
  const list = kosts.filter((k) => favorites.includes(k.id));
  const grid = document.getElementById("favoritesGrid");
  const campusId = document.getElementById("filterCampus").value;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-box"><h3>Belum ada kos tersimpan</h3><p>Klik ikon hati pada kartu kos untuk menyimpannya di sini.</p></div>`;
    return;
  }
  grid.innerHTML = list.map((k) => createKostCardHTML(k, campusId)).join("");
}

window.toggleFavorite = function (id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
    showToast("Dihapus dari daftar tersimpan");
  } else {
    favorites.push(id);
    showToast("Disimpan ke daftar favorit");
  }
  saveLocalCache();
  updateBadges();
  if (activeView === "view-explore") renderExplore();
  if (activeView === "view-favorites") renderFavorites();
};

// ================= VIEW 4: PENGAJUAN SEWA (PENCARI) =================
function renderSeekerBookings() {
  const container = document.getElementById("bookingsList");
  if (!bookings.length) {
    container.innerHTML = `<div class="empty-box"><h3>Belum ada pengajuan sewa</h3><p>Buka salah satu kos lalu klik Ajukan Sewa pada panel detail.</p></div>`;
    return;
  }

  container.innerHTML = bookings
    .map((b) => {
      const kost = kosts.find((k) => k.id === b.kostId);
      const wa = normalizeWa(b.kostWa || (kost && kost.whatsapp));
      const msg = encodeURIComponent(`Halo, saya ${b.penyewa} dengan kode pengajuan ${b.id} untuk ${b.kostNama} di Cari Kos. Mohon konfirmasinya.`);
      return `
        <div class="booking-card">
          <div>
            <span class="badge-soft">${b.id}</span>
            <h3 style="margin:6px 0 4px;">${b.kostNama}</h3>
            <p class="subtitle">Penyewa: <strong>${b.penyewa}</strong> • Masuk: <strong>${b.tanggalMasuk}</strong> (${b.durasi} Bulan)</p>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:800; color:var(--primary); font-size:1.05rem; margin-bottom:8px;">${rupiah(b.total)}</div>
            <div class="action-btns" style="justify-content:flex-end;">
              <span class="status-badge ${b.status}">${b.status}</span>
              <a href="https://wa.me/${wa}?text=${msg}" target="_blank" class="btn-xs approve">Chat WA</a>
              ${b.status === "Menunggu" ? `<button type="button" class="btn-xs reject" onclick="cancelBooking('${b.id}')">Batalkan</button>` : ""}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

window.cancelBooking = async function (id) {
  if (!confirm("Batalkan pengajuan sewa ini?")) return;
  try {
    await fbRequest(`bookings/${id}`, "DELETE");
    bookings = bookings.filter((b) => b.id !== id);
    saveLocalCache();
    updateBadges();
    renderSeekerBookings();
    showToast("Pengajuan sewa dibatalkan");
  } catch (err) {
    showToast("Gagal membatalkan pengajuan ke server.");
  }
};

// ================= SLIDE-OVER DETAIL DRAWER =================
window.openDetailDrawer = function (id) {
  const kost = kosts.find((k) => k.id === id);
  if (!kost) return;

  const fotos = Array.isArray(kost.fotos) && kost.fotos.length ? kost.fotos : [getMainPhoto(kost)];
  const today = new Date().toISOString().split("T")[0];
  const waNumber = normalizeWa(kost.whatsapp);
  const pesanWa = encodeURIComponent(`Halo ${kost.pemilik || "Pemilik"}, saya tertarik dengan ${kost.nama} (${kost.kota}, Banjarbaru) di Cari Kos. Apakah kamar masih tersedia?`);
  const gmapsUrl = `https://www.google.com/maps?q=${kost.lat},${kost.lng}`;
  const nearestCampuses = getNearestCampusesForPoint(kost.lat, kost.lng, 3);

  document.getElementById("drawerContent").innerHTML = `
    <div class="gallery-main-wrap">
      <img id="drawerMainImg" src="${fotos[0]}" alt="${kost.nama}" />
    </div>
    ${
      fotos.length > 1
        ? `<div class="gallery-thumbs">
            ${fotos
              .map(
                (src, idx) =>
                  `<img src="${src}" class="gallery-thumb ${idx === 0 ? "active" : ""}" onclick="changeDrawerPhoto(this, '${src.replace(/'/g, "\\'")}')" alt="Foto ${idx + 1}" />`
              )
              .join("")}
          </div>`
        : ""
    }

    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
      <span class="type-badge ${kost.tipe}">${kost.tipe} • ${kost.kota}</span>
      <span class="rating-pill">⭐ ${kost.rating} (${kost.ulasan || 10} ulasan)</span>
    </div>
    <h2 style="font-size:1.35rem; font-weight:800;">${kost.nama}</h2>
    <p class="card-loc" style="margin-top:4px;">📍 ${kost.lokasi} • <strong style="color:#ef4444;">Sisa ${kost.sisaKamar} kamar</strong></p>

    <div class="owner-mini-bar">
      <div>
        <div style="font-size:0.74rem; color:#64748b;">Pengelola / Pemilik</div>
        <strong>${kost.pemilik || "Pemilik Terverifikasi"}</strong>
        <div style="font-size:0.78rem; color:#059669;">WA: +${waNumber}</div>
      </div>
      <a href="${gmapsUrl}" target="_blank" class="btn-secondary" style="text-decoration:none;">Buka Google Maps ↗</a>
    </div>

    <div class="drawer-section">
      <h4>🎓 Jarak ke Kampus Banjarbaru Terdekat</h4>
      <div class="campus-dist-list">
        ${nearestCampuses
          .map(
            (item, i) => `
            <div class="campus-dist-item ${i === 0 ? "closest" : ""}">
              <div>
                <strong>${item.campus.nama}</strong>
                <small>${item.campus.area}${i === 0 ? " • Kampus Terdekat" : ""}</small>
              </div>
              <div class="campus-dist-right">
                <span class="campus-dist-km">${formatDistance(item.km)}</span>
                <span class="campus-dist-time">${estimateTravelTime(item.km)}</span>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </div>

    <div class="drawer-section">
      <h4>Tentang Kos</h4>
      <p style="font-size:0.87rem; color:#475569; line-height:1.6;">${kost.deskripsi}</p>
    </div>

    <div class="drawer-section">
      <h4>Fasilitas Tersedia</h4>
      <div class="fac-tags">
        ${kost.fasilitas.map((f) => `<span class="fac-tag">✓ ${f}</span>`).join("")}
      </div>
    </div>

    <div class="drawer-section">
      <h4>Peraturan Kos</h4>
      <ul style="padding-left:18px; font-size:0.84rem; color:#475569; line-height:1.7;">
        ${(kost.peraturan && kost.peraturan.length ? kost.peraturan : ["Wajib menunjukkan identitas saat check-in", "Menjaga ketenangan lingkungan kos"]).map((p) => `<li>${p}</li>`).join("")}
      </ul>
    </div>

    <div class="booking-box">
      <h4 style="margin-bottom:12px;">Ajukan Sewa Kamar</h4>
      <div class="form-grid" style="margin-bottom:14px;">
        <div class="form-field">
          <label>Nama Penyewa</label>
          <input type="text" id="bookName" placeholder="Nama lengkap kamu" value="Calon Penghuni" />
        </div>
        <div class="form-field">
          <label>No. WA Penyewa</label>
          <input type="text" id="bookPhone" placeholder="0812..." value="081255667788" />
        </div>
        <div class="form-field">
          <label>Tanggal Mulai</label>
          <input type="date" id="bookDate" value="${today}" min="${today}" />
        </div>
        <div class="form-field">
          <label>Durasi Sewa</label>
          <select id="bookDuration" onchange="recalcBooking(${kost.harga})">
            <option value="1">1 Bulan (Normal)</option>
            <option value="3">3 Bulan (Diskon 5%)</option>
            <option value="6">6 Bulan (Diskon 10%)</option>
            <option value="12">12 Bulan (Diskon 15%)</option>
          </select>
        </div>
      </div>

      <div id="bookingSummary"></div>

      <div class="drawer-actions">
        <a href="https://wa.me/${waNumber}?text=${pesanWa}" target="_blank" class="btn-wa-outline">
          💬 Chat WA Pemilik
        </a>
        <button type="button" id="btnSubmitBooking" class="btn-primary" onclick="submitBooking(${kost.id})" ${kost.sisaKamar <= 0 ? "disabled" : ""}>
          ${kost.sisaKamar > 0 ? "Ajukan Sewa" : "Kamar Penuh"}
        </button>
      </div>
    </div>
  `;

  recalcBooking(kost.harga);
  document.getElementById("drawerOverlay").classList.remove("hidden");
  document.getElementById("detailDrawer").classList.add("open");
};

window.changeDrawerPhoto = function (thumbEl, src) {
  document.getElementById("drawerMainImg").src = src;
  document.querySelectorAll(".gallery-thumb").forEach((el) => el.classList.remove("active"));
  thumbEl.classList.add("active");
};

window.recalcBooking = function (hargaBulan) {
  const durasi = Number(document.getElementById("bookDuration").value);
  const diskonRate = durasi === 3 ? 0.05 : durasi === 6 ? 0.1 : durasi === 12 ? 0.15 : 0;
  const subtotal = hargaBulan * durasi;
  const diskon = Math.round(subtotal * diskonRate);
  const total = subtotal - diskon;

  document.getElementById("bookingSummary").innerHTML = `
    <div class="summary-line"><span>Sewa ${durasi} bulan</span><span>${rupiah(subtotal)}</span></div>
    ${diskon > 0 ? `<div class="summary-line" style="color:#059669;"><span>Hemat durasi (${diskonRate * 100}%)</span><span>-${rupiah(diskon)}</span></div>` : ""}
    <div class="summary-line total"><span>Total Pembayaran</span><span>${rupiah(total)}</span></div>
  `;
};

window.submitBooking = async function (kostId) {
  const kost = kosts.find((k) => k.id === kostId);
  if (!kost) return;

  const btn = document.getElementById("btnSubmitBooking");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Mengirim...";
  }

  const penyewa = document.getElementById("bookName").value.trim() || "Calon Penghuni";
  const noHpPenyewa = document.getElementById("bookPhone").value.trim() || "-";
  const tanggalMasuk = document.getElementById("bookDate").value;
  const durasi = Number(document.getElementById("bookDuration").value);
  const diskonRate = durasi === 3 ? 0.05 : durasi === 6 ? 0.1 : durasi === 12 ? 0.15 : 0;
  const total = Math.round(kost.harga * durasi * (1 - diskonRate));

  const newBooking = {
    id: `BK-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
    kostId: kost.id,
    kostNama: kost.nama,
    kostWa: normalizeWa(kost.whatsapp),
    penyewa,
    noHpPenyewa,
    tanggalMasuk,
    durasi,
    total,
    status: "Menunggu"
  };

  try {
    await fbRequest(`bookings/${newBooking.id}`, "PUT", newBooking);
    bookings.unshift(newBooking);
    saveLocalCache();
    updateBadges();
    closeDetailDrawer();
    showToast(`Pengajuan ${newBooking.id} terkirim online!`);
  } catch (err) {
    showToast("Gagal mengirim pengajuan ke server Firebase.");
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Ajukan Sewa";
    }
  }
};

function closeDetailDrawer() {
  document.getElementById("detailDrawer").classList.remove("open");
  document.getElementById("drawerOverlay").classList.add("hidden");
}

// ================= OWNER DASHBOARD =================
function renderOwnerDashboard() {
  const totalKamar = kosts.reduce((sum, k) => sum + Number(k.totalKamar || 10), 0);
  const sisaKamar = kosts.reduce((sum, k) => sum + Number(k.sisaKamar || 0), 0);
  const terisi = Math.max(0, totalKamar - sisaKamar);
  const occupancy = totalKamar ? Math.round((terisi / totalKamar) * 100) : 0;
  const estRevenue = kosts.reduce((sum, k) => sum + Math.max(0, Number(k.totalKamar || 10) - Number(k.sisaKamar || 0)) * Number(k.harga || 0), 0);
  const pending = bookings.filter((b) => b.status === "Menunggu").length;

  document.getElementById("kpiRevenue").textContent = rupiah(estRevenue);
  document.getElementById("kpiOccupancy").textContent = `${occupancy}%`;
  document.getElementById("kpiRoomsSub").textContent = `${terisi} / ${totalKamar} kamar terisi`;
  document.getElementById("kpiProperties").textContent = `${kosts.length} Unit`;
  document.getElementById("kpiPending").textContent = pending;

  if (typeof Chart !== "undefined") {
    const revCtx = document.getElementById("revenueChart").getContext("2d");
    if (revChartInstance) revChartInstance.destroy();
    const baseM = estRevenue / 1000000;
    revChartInstance = new Chart(revCtx, {
      type: "bar",
      data: {
        labels: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
        datasets: [
          {
            label: "Pendapatan (Juta Rp)",
            data: [0.76, 0.82, 0.87, 0.91, 0.96, 1].map((m) => Number((baseM * m).toFixed(1))),
            backgroundColor: "#4f46e5",
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { color: "#f1f5f9" } }, x: { grid: { display: false } } }
      }
    });

    const occCtx = document.getElementById("occupancyChart").getContext("2d");
    if (occChartInstance) occChartInstance.destroy();
    occChartInstance = new Chart(occCtx, {
      type: "doughnut",
      data: {
        labels: ["Kamar Terisi", "Kamar Kosong"],
        datasets: [{ data: [terisi, sisaKamar], backgroundColor: ["#10b981", "#e2e8f0"], borderWidth: 0 }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  renderRequestsTable("ownerRecentRequests", bookings.slice(0, 5));
}

function renderRequestsTable(tbodyId, data) {
  const tbody = document.getElementById(tbodyId);
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#64748b; padding:28px;">Belum ada permintaan sewa.</td></tr>`;
    return;
  }

  tbody.innerHTML = data
    .map((b) => {
      const waTenant = normalizeWa(b.noHpPenyewa);
      return `
        <tr>
          <td><strong>${b.id}</strong></td>
          <td>
            <strong>${b.penyewa}</strong>
            <div style="font-size:0.75rem; color:#64748b;">${b.noHpPenyewa || "-"}</div>
          </td>
          <td>${b.kostNama}</td>
          <td>${b.tanggalMasuk} (${b.durasi} bln)</td>
          <td><strong>${rupiah(b.total)}</strong></td>
          <td><span class="status-badge ${b.status}">${b.status}</span></td>
          <td>
            <div class="action-btns">
              ${
                b.status === "Menunggu"
                  ? `<button type="button" class="btn-xs approve" onclick="updateBookingStatus('${b.id}', 'Disetujui')">Terima</button>
                     <button type="button" class="btn-xs reject" onclick="updateBookingStatus('${b.id}', 'Ditolak')">Tolak</button>`
                  : ""
              }
              <a href="https://wa.me/${waTenant}" target="_blank" class="btn-xs edit">WA</a>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.updateBookingStatus = async function (bookingId, status) {
  const item = bookings.find((b) => b.id === bookingId);
  if (!item) return;

  try {
    await fbRequest(`bookings/${bookingId}`, "PATCH", { status });
    item.status = status;

    if (status === "Disetujui") {
      const kost = kosts.find((k) => k.id === item.kostId);
      if (kost && kost.sisaKamar > 0) {
        kost.sisaKamar -= 1;
        await fbRequest(`kosts/k_${kost.id}`, "PATCH", { sisaKamar: kost.sisaKamar });
      }
    }

    saveLocalCache();
    updateBadges();
    refreshActiveView();
    showToast(`Pengajuan ${bookingId} telah ${status.toLowerCase()}.`);
  } catch (err) {
    showToast("Gagal memperbarui status ke server Firebase.");
  }
};

function renderOwnerRequests() {
  renderRequestsTable("ownerRequestsTable", bookings);
}

function renderOwnerProperties() {
  const tbody = document.getElementById("ownerPropertiesTable");
  tbody.innerHTML = kosts
    .map((k) => {
      const nearest = getCampusReference(k, "all");
      return `
        <tr>
          <td>
            <div class="prop-cell">
              <img src="${getMainPhoto(k)}" alt="${k.nama}" />
              <div>
                <strong>${k.nama}</strong>
                <div style="font-size:0.75rem; color:#64748b;">${k.kota} • ${(k.fotos || []).length} foto</div>
              </div>
            </div>
          </td>
          <td>
            <strong>${nearest.campus.singkat}</strong>
            <div style="font-size:0.75rem; color:#059669;">${formatDistance(nearest.km)} (${estimateTravelTime(nearest.km)})</div>
          </td>
          <td><span class="type-badge ${k.tipe}">${k.tipe}</span></td>
          <td><strong>${rupiah(k.harga)}</strong></td>
          <td>Sisa <strong>${k.sisaKamar}</strong> / ${k.totalKamar}</td>
          <td style="font-size:0.8rem;">+${normalizeWa(k.whatsapp)}</td>
          <td>
            <div class="action-btns">
              <button type="button" class="btn-xs edit" onclick="openPropertyModal(${k.id})">Edit</button>
              <button type="button" class="btn-xs reject" onclick="deleteProperty(${k.id})">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.deleteProperty = async function (id) {
  if (!confirm("Hapus properti kos ini secara permanen dari semua perangkat?")) return;
  try {
    await fbRequest(`kosts/k_${id}`, "DELETE");
    kosts = kosts.filter((k) => k.id !== id);
    favorites = favorites.filter((f) => f !== id);
    saveLocalCache();
    updateBadges();
    renderOwnerProperties();
    showToast("Properti berhasil dihapus secara online");
  } catch (err) {
    showToast("Gagal menghapus properti dari Firebase.");
  }
};

// ================= MODAL TAMBAH & EDIT PROPERTI =================
function updatePickerNearestPreview(lat, lng) {
  const infoEl = document.getElementById("pickerNearestInfo");
  if (!infoEl) return;
  const top = getNearestCampusesForPoint(lat, lng, 1)[0];
  if (top) {
    infoEl.textContent = `🎓 Otomatis terdeteksi: ${formatDistance(top.km)} dari ${top.campus.nama} (${estimateTravelTime(top.km)})`;
  }
}

window.openPropertyModal = function (editId = null) {
  const form = document.getElementById("propertyForm");
  form.reset();
  modalPhotos = [];
  modalCustomFacilities = [];

  document.querySelectorAll("#facilityCheckboxGrid input[type='checkbox']").forEach((cb) => (cb.checked = false));

  let lat = BJB_CAMPUSES[0].lat;
  let lng = BJB_CAMPUSES[0].lng;

  if (editId) {
    const k = kosts.find((item) => item.id === editId);
    if (!k) return;

    document.getElementById("propertyModalTitle").textContent = "Edit Properti Kos";
    document.getElementById("btnSubmitProperty").textContent = "Simpan Perubahan";
    document.getElementById("editKostId").value = k.id;
    document.getElementById("inputNama").value = k.nama;
    document.getElementById("inputPemilik").value = k.pemilik || "";
    document.getElementById("inputKota").value = k.kota;
    document.getElementById("inputTipe").value = k.tipe;
    document.getElementById("inputLokasi").value = k.lokasi;
    document.getElementById("inputHarga").value = k.harga;
    document.getElementById("inputHargaCoret").value = k.hargaCoret || "";
    document.getElementById("inputTotalKamar").value = k.totalKamar;
    document.getElementById("inputSisaKamar").value = k.sisaKamar;
    document.getElementById("inputWa").value = k.whatsapp;
    document.getElementById("inputDeskripsi").value = k.deskripsi;
    document.getElementById("inputPeraturan").value = (k.peraturan || []).join("\n");

    modalPhotos = Array.isArray(k.fotos) ? [...k.fotos] : [getMainPhoto(k)];
    lat = k.lat || lat;
    lng = k.lng || lng;

    const standardSet = new Set();
    document.querySelectorAll("#facilityCheckboxGrid input[type='checkbox']").forEach((cb) => {
      standardSet.add(cb.value);
      if (k.fasilitas.includes(cb.value)) cb.checked = true;
    });
    modalCustomFacilities = k.fasilitas.filter((f) => !standardSet.has(f));
  } else {
    document.getElementById("propertyModalTitle").textContent = "Tambah Properti Kos Baru";
    document.getElementById("btnSubmitProperty").textContent = "Simpan & Publikasikan Kos";
    document.getElementById("editKostId").value = "";
    ["WiFi", "KM Dalam", "Kasur Springbed", "Parkir Motor"].forEach((val) => {
      const cb = document.querySelector(`#facilityCheckboxGrid input[value="${val}"]`);
      if (cb) cb.checked = true;
    });
  }

  document.getElementById("inputLat").value = lat.toFixed(5);
  document.getElementById("inputLng").value = lng.toFixed(5);
  updatePickerNearestPreview(lat, lng);

  renderPhotoPreviews();
  renderCustomFacilityTags();
  document.getElementById("propertyModal").classList.remove("hidden");

  setTimeout(() => initPickerMap(lat, lng), 180);
};

window.closePropertyModal = function () {
  document.getElementById("propertyModal").classList.add("hidden");
};

function initPickerMap(lat, lng) {
  const el = document.getElementById("pickerMap");
  if (typeof L === "undefined") {
    el.innerHTML = `<div style="padding:20px; text-align:center; color:#64748b; font-size:0.82rem;">Peta offline. Koordinat tetap bisa diisi manual di bawah.</div>`;
    return;
  }

  if (!pickerMapInstance) {
    pickerMapInstance = L.map("pickerMap").setView([lat, lng], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap"
    }).addTo(pickerMapInstance);

    pickerMarker = L.marker([lat, lng], { draggable: true }).addTo(pickerMapInstance);

    pickerMapInstance.on("click", (e) => {
      pickerMarker.setLatLng(e.latlng);
      document.getElementById("inputLat").value = e.latlng.lat.toFixed(5);
      document.getElementById("inputLng").value = e.latlng.lng.toFixed(5);
      updatePickerNearestPreview(e.latlng.lat, e.latlng.lng);
    });

    pickerMarker.on("dragend", () => {
      const pos = pickerMarker.getLatLng();
      document.getElementById("inputLat").value = pos.lat.toFixed(5);
      document.getElementById("inputLng").value = pos.lng.toFixed(5);
      updatePickerNearestPreview(pos.lat, pos.lng);
    });
  } else {
    pickerMapInstance.setView([lat, lng], 14);
    pickerMarker.setLatLng([lat, lng]);
  }
  pickerMapInstance.invalidateSize();
}

function renderPhotoPreviews() {
  const grid = document.getElementById("photoPreviewGrid");
  if (!modalPhotos.length) {
    grid.innerHTML = `<p style="grid-column:1/-1; font-size:0.78rem; color:#64748b;">Belum ada foto ditambahkan (jika kosong, akan memakai foto default).</p>`;
    return;
  }

  grid.innerHTML = modalPhotos
    .map(
      (src, idx) => `
      <div class="photo-preview-item">
        <img src="${src}" alt="Preview ${idx + 1}" />
        ${idx === 0 ? `<span class="photo-main-tag">Utama</span>` : ""}
        <button type="button" class="photo-remove-btn" onclick="removeModalPhoto(${idx})" title="Hapus Foto">&times;</button>
      </div>
    `
    )
    .join("");
}

window.removeModalPhoto = function (index) {
  modalPhotos.splice(index, 1);
  renderPhotoPreviews();
};

function renderCustomFacilityTags() {
  const wrap = document.getElementById("customFacilityTags");
  wrap.innerHTML = modalCustomFacilities
    .map(
      (f, idx) =>
        `<span class="fac-tag" style="display:inline-flex; align-items:center; gap:6px;">${f} <button type="button" style="border:none; background:none; cursor:pointer; font-weight:700;" onclick="removeCustomFacility(${idx})">&times;</button></span>`
    )
    .join("");
}

window.removeCustomFacility = function (idx) {
  modalCustomFacilities.splice(idx, 1);
  renderCustomFacilityTags();
};

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.add("hidden");
}

// ================= INIT & EVENT LISTENERS =================
document.addEventListener("DOMContentLoaded", () => {
  populateCampusSelects();

  // Switch role
  document.getElementById("btnRoleSeeker").addEventListener("click", () => switchRole("seeker"));
  document.getElementById("btnRoleOwner").addEventListener("click", () => switchRole("owner"));
  document.getElementById("btnQuickRoleTop").addEventListener("click", () => switchRole(activeRole === "seeker" ? "owner" : "seeker"));
  document.getElementById("btnAddKostTop").addEventListener("click", () => openPropertyModal());

  // Sidebar nav
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Search & Filters
  document.getElementById("globalSearch").addEventListener("input", () => {
    if (activeRole === "seeker" && activeView !== "view-explore") switchView("view-explore");
    renderExplore();
  });

  ["filterCity", "filterType", "filterPrice", "filterSort", "filterRadius"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderExplore);
  });

  document.getElementById("filterCampus").addEventListener("change", (e) => {
    if (e.target.value !== "all") {
      document.getElementById("filterSort").value = "nearest";
      document.getElementById("filterCity").value = "all";
    }
    renderExplore();
  });

  document.getElementById("btnQuickNearCampus").addEventListener("click", (e) => {
    onlyNearCampus = !onlyNearCampus;
    e.currentTarget.classList.toggle("active", onlyNearCampus);
    if (onlyNearCampus) {
      document.getElementById("filterSort").value = "nearest";
    }
    renderExplore();
  });

  document.getElementById("btnResetFilters").addEventListener("click", resetAllFilters);

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const fac = chip.dataset.facility;
      chip.classList.toggle("active");
      if (selectedFacilities.includes(fac)) {
        selectedFacilities = selectedFacilities.filter((f) => f !== fac);
      } else {
        selectedFacilities.push(fac);
      }
      renderExplore();
    });
  });

  // Grid / List toggle
  document.getElementById("btnViewGrid").addEventListener("click", () => {
    document.getElementById("kostGrid").classList.remove("list-mode");
    document.getElementById("btnViewGrid").classList.add("active");
    document.getElementById("btnViewList").classList.remove("active");
  });
  document.getElementById("btnViewList").addEventListener("click", () => {
    document.getElementById("kostGrid").classList.add("list-mode");
    document.getElementById("btnViewList").classList.add("active");
    document.getElementById("btnViewGrid").classList.remove("active");
  });

  // Map area buttons & campus focus
  document.querySelectorAll(".map-city-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMapCity = btn.dataset.city;
      activeMapCampus = "all";
      document.getElementById("mapCampusFocus").value = "all";
      document.querySelectorAll(".map-city-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      initOrUpdateMap();
    });
  });

  document.getElementById("mapCampusFocus").addEventListener("change", (e) => {
    activeMapCampus = e.target.value;
    if (activeMapCampus !== "all") {
      activeMapCity = "all";
      document.querySelectorAll(".map-city-btn").forEach((b) => b.classList.toggle("active", b.dataset.city === "all"));
    }
    initOrUpdateMap();
  });

  // Drawer & Modal close
  document.getElementById("closeDrawer").addEventListener("click", closeDetailDrawer);
  document.getElementById("drawerOverlay").addEventListener("click", closeDetailDrawer);
  document.getElementById("closePropertyModal").addEventListener("click", closePropertyModal);

  // Mobile sidebar
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarOverlay").classList.remove("hidden");
  });
  document.getElementById("sidebarOverlay").addEventListener("click", closeMobileSidebar);

  // Reset data online ke 12 kos awal Banjarbaru
  document.getElementById("btnResetDemo").addEventListener("click", async () => {
    if (!confirm("Reset data online di Firebase kembali ke 12 data kos awal Banjarbaru?")) return;
    try {
      showToast("Mereset data di Firebase...");
      await seedDefaultDataToFirebase();
      localStorage.removeItem(KEY_FAVS);
      favorites = [401, 404];
      await syncFromFirebase(true);
      showToast("Data berhasil dikembalikan ke awal!");
    } catch (err) {
      showToast("Gagal mereset data ke Firebase.");
    }
  });

  // Upload multiple photos
  document.getElementById("inputFotoFile").addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      if (modalPhotos.length >= 6) {
        showToast("Maksimal 6 foto per properti agar upload cepat.");
        break;
      }
      try {
        const compressed = await compressImageFile(file);
        modalPhotos.push(compressed);
      } catch (err) {
        showToast("Gagal membaca salah satu file gambar.");
      }
    }
    e.target.value = "";
    renderPhotoPreviews();
  });

  document.getElementById("btnAddFotoUrl").addEventListener("click", () => {
    const input = document.getElementById("inputFotoUrl");
    const url = input.value.trim();
    if (!url) return;
    modalPhotos.push(url);
    input.value = "";
    renderPhotoPreviews();
  });

  document.getElementById("btnAddCustomFacility").addEventListener("click", () => {
    const input = document.getElementById("inputCustomFacility");
    const val = input.value.trim();
    if (!val) return;
    if (!modalCustomFacilities.includes(val)) {
      modalCustomFacilities.push(val);
      renderCustomFacilityTags();
    }
    input.value = "";
  });

  // Update picker map saat kecamatan diganti
  document.getElementById("inputKota").addEventListener("change", (e) => {
    const c = BJB_CENTERS[e.target.value];
    if (!c) return;
    document.getElementById("inputLat").value = c.lat.toFixed(5);
    document.getElementById("inputLng").value = c.lng.toFixed(5);
    updatePickerNearestPreview(c.lat, c.lng);
    if (pickerMapInstance && pickerMarker) {
      pickerMapInstance.setView([c.lat, c.lng], c.zoom);
      pickerMarker.setLatLng([c.lat, c.lng]);
    }
  });

  ["inputLat", "inputLng"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      const lat = Number(document.getElementById("inputLat").value);
      const lng = Number(document.getElementById("inputLng").value);
      if (lat && lng) updatePickerNearestPreview(lat, lng);
    });
  });

  // Submit Tambah / Edit Kos ke Firebase
  document.getElementById("propertyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("btnSubmitProperty");
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Menyimpan ke server...";

    const editId = document.getElementById("editKostId").value;
    const checkedFac = [...document.querySelectorAll("#facilityCheckboxGrid input:checked")].map((el) => el.value);
    const allFacilities = [...new Set([...checkedFac, ...modalCustomFacilities])];
    const hargaCoretVal = Number(document.getElementById("inputHargaCoret").value);
    const peraturanLines = document
      .getElementById("inputPeraturan")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = editId ? kosts.find((k) => k.id === Number(editId)) : null;

    const payload = {
      id: editId ? Number(editId) : Date.now(),
      nama: document.getElementById("inputNama").value.trim(),
      pemilik: document.getElementById("inputPemilik").value.trim(),
      kota: document.getElementById("inputKota").value,
      tipe: document.getElementById("inputTipe").value,
      lokasi: document.getElementById("inputLokasi").value.trim(),
      harga: Number(document.getElementById("inputHarga").value),
      hargaCoret: hargaCoretVal > 0 ? hargaCoretVal : null,
      rating: existing ? existing.rating : 4.9,
      ulasan: existing ? existing.ulasan : 1,
      totalKamar: Number(document.getElementById("inputTotalKamar").value),
      sisaKamar: Number(document.getElementById("inputSisaKamar").value),
      lat: Number(document.getElementById("inputLat").value) || BJB_CENTERS["Banjarbaru Utara"].lat,
      lng: Number(document.getElementById("inputLng").value) || BJB_CENTERS["Banjarbaru Utara"].lng,
      fasilitas: allFacilities.length ? allFacilities : ["WiFi", "KM Dalam"],
      peraturan: peraturanLines.length ? peraturanLines : ["Wajib menunjukkan KTP saat check-in", "Menjaga ketenangan lingkungan kos"],
      deskripsi: document.getElementById("inputDeskripsi").value.trim(),
      whatsapp: normalizeWa(document.getElementById("inputWa").value),
      fotos: modalPhotos.length
        ? [...modalPhotos]
        : ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80"]
    };

    try {
      await fbRequest(`kosts/k_${payload.id}`, "PUT", payload);

      if (editId) {
        const idx = kosts.findIndex((k) => k.id === Number(editId));
        if (idx !== -1) kosts[idx] = payload;
        showToast(`Properti "${payload.nama}" diperbarui di semua perangkat!`);
      } else {
        kosts.unshift(payload);
        kosts = sortKostsOrder(kosts);
        showToast(`Properti "${payload.nama}" tayang online di semua perangkat!`);
      }

      saveLocalCache();
      closePropertyModal();
      refreshActiveView();
    } catch (err) {
      console.error(err);
      showToast("Gagal menyimpan ke Firebase. Cek koneksi internet atau ukuran foto.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  // Render cepat dari cache lokal lalu langsung sinkron ke Firebase
  updateBadges();
  renderExplore();
  syncFromFirebase(true);
});
