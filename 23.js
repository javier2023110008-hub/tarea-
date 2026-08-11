const { mapear } = typeof require === "function" ? require("./utils.js") : globalThis.Utils;

function duplicar(arr) {
  return mapear(arr, (n) => n * 2);
}

console.log(duplicar([1,2,3]));
console.log(duplicar([]));
