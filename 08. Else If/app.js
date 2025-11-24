// const color = "mati"

// if (color === "merah") {
//    console.info("Stop")
// } else if (color === "kuning") {
//    console.info("Warning")
// } else if (color === "hijau") {
//    console.info("Gas 🔥🔥🔥")
// } else {
//    console.info("Semua itu diluar warna yag ditentukan")
// }

// Challange

// Buat variable number, tergantung nilai variable ini log teks jika nilainya
// Satuan, puluhan, ratusan dan jika lebih dari ratusan log nilainya langsung
// Contoh :
// Nilai 14 seharusnya log "Puluhan"
// Nilai 5 Seharusnya log "Satuan"
// Nilai 1000 seharusnya log "1000"

const numbers = 19;

if (numbers < 10) {
   console.info("Satuan")
} else if (numbers <= 19) {
   console.info("Belasan")
} else if (numbers > 19 && numbers <= 99) {
   console.info("Puluhan")
} else if (numbers > 99 && numbers <= 999) {
   console.info("Ratusan")
} else {
   console.info(`Angka : ${numbers} lebih dari 999, ini adalah ribuan`)
}
