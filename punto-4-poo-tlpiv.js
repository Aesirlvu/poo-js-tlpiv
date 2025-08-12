// 4. Sobreescribir toUpperCase
String.prototype.toUpperCase = function () {
  return "ESTO ESTÁ PROHIBIDO";
};
console.log("Hola".toUpperCase());
