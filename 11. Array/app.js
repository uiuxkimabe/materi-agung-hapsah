// Challange

// Buat variable "usernames" yaitu array yang isinya 3 string :
// 1. Yandi, 2. Dimas, 3. Mita
// Log text dengan format "Ada total ___ username"

const usernames = [
   'Yandy',
   'Dimas',
   'Mita'
]

const totalUser = `Ada total ${usernames.length} usernames`
console.info(totalUser)

// Challange
// Gunakan array usernames sebelumnya buat variable baru dengan nama newusername berupa string
// Jika 'newusername' sudah ada di dalam array usernames,
// log "username sudah digunakan"
// Kalo engga log "Username tersedia"

const newUserName = 'Kimabe';
const hasListUser = usernames.includes(newUserName)
const check = hasListUser ? "User Sudah Digunakan !" : "User Masih Tersedia"

console.info(check)

// Challange 
// buat array yang isinya 3 makanan favorit 
// Menggunakan bracket notation, log text dengan format:
// "Makanan favoritku yaang kedua adalah __"

const listFavouriteFoods = ['King Crabs', 'Tuna Bakar', 'Telur Ceplok']
const checkFavourite = 1
console.info(`Makanan favoritku nomor dua adalah ${listFavouriteFoods[checkFavourite]}`)