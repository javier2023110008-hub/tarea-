function min(arr) {
  let menor = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < menor) menor = arr[i];
  }
  return menor;
}

console.log(min([3,9,6]));
console.log(min([67,35,54,26]));
console.log(min([5,9,2,4,5,7]));
