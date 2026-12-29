const namaToko = "CiptaTech Repair Sidoarjo";
const batasMaksimalAntrean = 3;
let totalPendapatan = 0;

let antreanServis = [
  {
    kodeNota: "SRV-01",
    pelanggan: "Andi",
    device: "Laptop Asus Vivobook 14",
    biayaJasa: 150000,
    biayaSparepart: 350000,
    member: true
  },
  {
    kodeNota: "SRV-02",
    pelanggan: "Budi",
    device: "iPhone 11",
    biayaJasa: 250000,
    biayaSparepart: 450000,
    member: false
  }
];

function tambahAntrean(kode, nama, perangkat, jasa, part, statusMember) {
  if (antreanServis.length < batasMaksimalAntrean) {
    const dataBaru = {
      kodeNota: kode,
      pelanggan: nama,
      device: perangkat,
      biayaJasa: jasa,
      biayaSparepart: part,
      member: statusMember
    };
    antreanServis.push(dataBaru);
    console.log(`[INFO] Antrean ${kode} (${nama}) berhasil ditambahkan.`);
  } else {
    console.log(`[PENUH] Maaf ${nama}, antrean hari ini sudah mencapai batas (${batasMaksimalAntrean} unit).`);
  }
}

function hitungTagihanAkhir(itemServis) {
  let subtotal = itemServis.biayaJasa + itemServis.biayaSparepart;
  let diskon = 0;

  if (itemServis.member === true && subtotal >= 300000) {
    diskon = subtotal * 0.10;
  }

  return subtotal - diskon;
}

console.log(`=== ${namaToko} ===\n`);
tambahAntrean("SRV-03", "Citra", "PC Kantor Rakitan", 200000, 3000000, true);
tambahAntrean("SRV-04", "Dani", "Samsung A54", 100000, 250000, false); // Akan ditolak karena penuh

console.log("\n--- RINCIAN TAGIHAN PELANGGAN ---");

antreanServis.forEach((item, index) => {
  const totalBayar = hitungTagihanAkhir(item);
  
  totalPendapatan += totalBayar;

  const labelMember = item.member ? "Member (Diskon 10%)" : "Non-Member";
  console.log(`${index + 1}. [${item.kodeNota}] ${item.pelanggan} - ${item.device} | ${labelMember} | Tagihan: Rp ${totalBayar.toLocaleString('id-ID')}`);
});

console.log(`\nTotal Estimasi Pendapatan Hari Ini: Rp ${totalPendapatan.toLocaleString('id-ID')}`);

console.log("\n--- PROSES PENGERJAAN ANTREAN ---");
let urutanProses = 1;

while (antreanServis.length > 0) {
  const sedangDikerjakan = antreanServis.shift();
  console.log(`Proses ke-${urutanProses}: Menyelesaikan ${sedangDikerjakan.kodeNota} milik ${sedangDikerjakan.pelanggan}... Selesai!`);
  
  urutanProses++;
}

console.log(`\nStatus Akhir: Semua antrean selesai (Sisa antrean: ${antreanServis.length}).`);