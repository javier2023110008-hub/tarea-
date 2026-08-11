const { mayor } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function max(arr) {
  return mayor(arr);
}

console.log(max([3,9,6]));
console.log(max([67,35,54,26]));
console.log(max([5,9,2,4,5,7]));
