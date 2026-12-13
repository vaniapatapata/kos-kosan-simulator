// Data awal game
const INITIAL_ROOMS = [
  { id: 1, name: "Kamar 101", level: 1, tenant: null, rent: 800000, facilities: ["Kasur"] },
  { id: 2, name: "Kamar 102", level: 1, tenant: null, rent: 800000, facilities: ["Kasur"] },
  { id: 3, name: "Kamar 201", level: 1, tenant: null, rent: 850000, facilities: ["Kasur"] },
  { id: 4, name: "Kamar 202", level: 1, tenant: null, rent: 850000, facilities: ["Kasur"] },
];

const TENANT_NAMES = [
  "Budi", "Andi", "Rina", "Sari", "Dimas", "Putri", "Fajar", "Lina",
  "Rizki", "Maya", "Agus", "Dewi", "Yoga", "Citra", "Hendra"
];

const TENANT_TYPES = [
  { type: "Mahasiswa", budget: 900000, happiness: 70 },
  { type: "Karyawan", budget: 1200000, happiness: 65 },
  { type: "Freelancer", budget: 1000000, happiness: 60 },
  { type: "Anak Kost Drama", budget: 750000, happiness: 50 },
];

const EVENTS = [
  { text: "Penghuni mengeluh WiFi lambat.", effect: { reputation: -5 } },
  { text: "Seseorang telat bayar sewa.", effect: { money: -200000 } },
  { text: "Tetangga komplain suara berisik.", effect: { reputation: -3 } },
  { text: "Penghuni kasih bonus karena puas.", effect: { money: 150000, reputation: 5 } },
  { text: "Ada calon penghuni bagus datang!", effect: {} },
];
