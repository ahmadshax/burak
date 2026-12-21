// ARchitectual pettrn : MVC, Dependency Injection , MVP

// Design pattern: Middleware,Decotor

console.log("executed fff");

// import moment from "moment";

// const currentTime = moment().format("yyyy mm dd");
// console.log(currentTime);
// const person: string = "martin";
// const count: number = 100;
function reverseSentence(str) {
  return str
    .split(" ")
    .map((word) => {
      return word.split("").reverse().join("");
    })
    .join(" ");
}

console.log(reverseSentence("we like coding!"));
