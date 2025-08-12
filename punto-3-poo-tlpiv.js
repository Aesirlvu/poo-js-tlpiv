// 3. Agregar método a String.prototype
String.prototype.concatenarPalabra = function (palabra) {
  return `${this} ${palabra}`;
};
console.log("Hola".concatenarPalabra("mundo!"));
