// Challange
// Kamu penual buah dengan price list berikut :
// Apel = 5000, dan Pisang = 10000
// Ada customer membeli 3 apel dan 2 pisang
// Dia juga punya kupon diskon 10%
// Hitung dan log total harga

// Diketahui
// const priecApple = 5000;
// const priceBanana = 10000;
// const couponDiscount = 10000;
// const qtyApple = 3;
// const qtyBanana = 2

// const buy = (qtyApple * priecApple) + (qtyBanana * priceBanana)
// const payment = buy - couponDiscount;

// const summaryText = `Total pembelian customer sebelum diskon ${buy}, lalu setelah di diskon adalah : ${payment}`

// console.log(buy)
// console.info(payment)
// console.info(summaryText)

const priceApple = 5000;
const priceBanana = 10000;
const discount = 0.1;
const qtyApple = 3;
const qtyBanana = 2;

const total = (priceApple * qtyApple) + (priceBanana * qtyBanana)
const payment = total - (total * discount)

const conclusion = `Total pembelian customer sebelum diskon : ${total}, 
lalu setelah di diskon adalah : ${payment}`

console.info(total)
console.info(payment)
console.info(conclusion)