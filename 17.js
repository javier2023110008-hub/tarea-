function capitalizar(str) {
  if (typeof str !== "string") {
    throw new TypeError("capitalizar: se esperaba un string, se recibió " + typeof str);
  }
  if (str === "") return "";

  let palabras = str.split(" ");
  let res = [];

  for (let i = 0; i < palabras.length; i++) {
    let p = palabras[i];
    if (p === "") {
      res.push(p);
      continue;
    }
    res.push(p[0].toUpperCase() + p.slice(1));
  }

  return res.join(" ");
}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("make it real"));
console.log(capitalizar(""));
console.log(capitalizar("hola  mundo"));

try {
  capitalizar(42);
} catch (error) {
  console.log(error.message);
}
