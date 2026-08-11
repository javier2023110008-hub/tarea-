function likes(n) {
  if (!Number.isFinite(n)) {
    throw new TypeError("likes: se esperaba un número finito, se recibió " + typeof n);
  }
  if (n < 0) {
    throw new RangeError("likes: el número de likes no puede ser negativo");
  }

  if (n < 1000) return String(n);
  if (n < 1000000) return (n / 1000) + "K";
  return (n / 1000000) + "M";
}

// Pruebas
console.log(likes(983));       // "983"
console.log(likes(1900));      // "1K"
console.log(likes(54000));     // "54K"
console.log(likes(120800));    // "120K"
console.log(likes(25222444));  // "25M"

try {
  likes("54000");
} catch (error) {
  console.log(error.message);
}
