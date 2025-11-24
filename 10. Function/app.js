// Function sebuah baris code untuk melakukan sesuatu

function sayHappyBirthday(name, age) {
   console.info(`Selamat Ulang Tahun ! ke ${age}, ${name}`)
}

// Challange
// Buat function yang log nama kamu. Selanjutnya panggil functionnya

function sayName() {
   console.info("Kiki Afrianto")
}

// Challange
// Buat function yang menerima argumen angka
// Jika angka itu nol, log "Netral".
// Jika angka itu positif, log "Positif".
// Jika angka itu negatif, log "Negatif
// 
function setNumbers(numbers) {
   if(numbers > 0) {
      console.info(`${numbers} Angka Positif`)
   } else if (numbers < 0) {
      console.info(`${numbers} Angka Negatif`)
   } else {
      console.info("Netral")
   }
}

// setNumbers(0)
// setNumbers(7)
// setNumbers(-5)

// Challange
// buat function yang mempunyai 2 parameter yaitu x dan y
// function ini akan log text dengan format :
// x ditambay y  sama dengan z

function penjumlahan(x,y) {
   const z = x + y
   console.info(`${x} ditambah ${y} sama dengan ${z}`)
}

penjumlahan(12,13)