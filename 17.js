function capitalizar(str) {
  if (str === "") return "";
  let palabras = str.split(" ");
  let res = [];

  for (let i = 0; i < palabras.length; i++) {
    let p = palabras[i];
    res.push(p[0].toUpperCase() + p.slice(1));
  }

  return res.join(" ");
}

if (typeof require === "undefined" || require.main === module) {
  console.log(capitalizar("hola mundo"));
  console.log(capitalizar("make it real"));
  console.log(capitalizar(""));
}

if (typeof module !== "undefined") module.exports = { capitalizar };
