console.log("hello");
// TASK M:

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

function amalbajarish(array: number[]): { number: number; kvadrat: number }[] {
  return array.map((number: number) => {
    return {
      number: number,
      kvadrat: number ** 2,
    };
  });
}

console.log(amalbajarish([2, 4, 8]));
