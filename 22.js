function posiciones(arr) {
  let pos = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) pos.push(i);
  }
  return pos;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(posiciones([1,2,3,4,5,6]));
  console.log(posiciones([]));
}

if (typeof module !== "undefined") module.exports = { posiciones };
