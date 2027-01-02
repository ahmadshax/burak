/* Project Standards:
- Logging standards
- Naming standards:function, method, variable = camalCase
   class = PASCAL
   folder => KEBAB
   CSS = snake

- Error handling */

/*Traditinal Api 
Rest Api
GraphQL Api
...*/

/*Traditional FD => SSR => EJS
Modern FD     => SPA => REACT*/

// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

function Property(obj: object, key: string): boolean {
  return key in obj;
}

console.log(Property({ name: "BMW", model: "M3" }, "model"));

console.log(Property({ name: "BMW", model: "M3" }, "color"));

// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// function objectToArray(obj: object): [string, any][] {
//   return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// function findOnlyNumber(arr: any[]): number {
//   let number = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] === "number") {
//       number += arr[i];
//     }
//   }

//   return number;
// }

// console.log(findOnlyNumber([50, "40", { son: 10 }, true, 5]));

// // TASK N:

// // Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// // MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
// function check(word: string): boolean {
//   return word === word.split("").reverse().join("");
// }

// console.log(check("mom"));
// console.log(check("dad"));
// console.log(check("car"));
// console.log(check("bus"));

// console.log("hello");
// // TASK M:

// // Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// // MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// function amalbajarish(array: number[]): { number: number; kvadrat: number }[] {
//   return array.map((number: number) => {
//     return {
//       number: number,
//       kvadrat: number ** 2,
//     };
//   });
// }

// console.log(amalbajarish([2, 4, 8]));
