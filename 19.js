const { menor } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function min(arr) {
  return menor(arr);
}

console.log(min([3,9,6]));
console.log(min([67,35,54,26]));
console.log(min([5,9,2,4,5,7]));
