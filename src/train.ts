console.log("hello");
function amalbajarish(array: number[]): { number: number; kvadrat: number }[] {
  return array.map((number: number) => {
    return {
      number: number,
      kvadrat: number ** 2,
    };
  });
}

console.log(amalbajarish([1, 2, 3]));
