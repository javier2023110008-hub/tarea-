function max(arr) {
  let mayor = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > mayor) mayor = arr[i];
  }
  return mayor;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(max([3,9,6]));
  console.log(max([67,35,54,26]));
  console.log(max([5,9,2,4,5,7]));
}

if (typeof module !== "undefined") module.exports = { max };
