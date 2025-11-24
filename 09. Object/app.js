// const name = "Banana";
// const weight = 5;
// const isSoldOut = false;

// const product = {
//    name: 'Banana',
//    weight: 5,
//    isSoldOut: false;
// }

// Challange
// Buat object "person" dengan property berikut 
// 1. Nama (string)
// 2. Umur (number)
// 3. Tahun lahir (number)
// 4. Punya pekerjaan atau tidak (boolean)

const person = {
   name: "John Doe",
   age: 30,
   yearOfBirth: 1995,
   isEmployed: true
}

// Challange
// Menggunakan object diatas (person), log text dengan format : " _____ lahir pada tahun _____"

const message = `${person.name} lahir pada tahun ${person.yearOfBirth}`
console.info(message)