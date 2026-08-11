function likes(n) {
  if (n < 1000) return String(n);
  if (n < 1000000) return (n / 1000) + "K";
  return (n / 1000000) + "M";
}

if (typeof require === "undefined" || require.main === module) {
  // Pruebas
  console.log(likes(983));       // "983"
  console.log(likes(1900));      // "1K"
  console.log(likes(54000));     // "54K"
  console.log(likes(120800));    // "120K"
  console.log(likes(25222444));  // "25M"
}

if (typeof module !== "undefined") module.exports = { likes };
