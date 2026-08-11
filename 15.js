function transcribir(adn) {
  let arn = "";
  for (let i = 0; i < adn.length; i++) {
    if (adn[i] === "G") arn += "C";
    else if (adn[i] === "C") arn += "G";
    else if (adn[i] === "T") arn += "A";
    else if (adn[i] === "A") arn += "U";
  }
  return arn;
}

if (typeof require === "undefined" || require.main === module) {
  console.log(transcribir("ACGT"));
  console.log(transcribir("ACGTGGTCTTAA"));
}

if (typeof module !== "undefined") module.exports = { transcribir };
