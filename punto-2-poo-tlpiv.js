//2. Clase: CuentaBancaria con get y set
class CuentaBancaria {
  titular;
  #saldo;

  constructor(titular, saldo) {
    this.titular = titular;
    this.#saldo = saldo;
  }

  get saldo() {
    return console.log(`Saldo actual: $${this.#saldo}`);
  }

  set saldo(monto) {
    if (monto < 0) {
      console.log("operación no válida.");
    } else if (monto > this.#saldo) {
      console.log("Fondos insuficientes.");
    } else {
      this.#saldo += monto;
      console.log(`Se han depositado: $${monto}.`);
    }
  }
}

cuenta1 = new CuentaBancaria("Sanche", 3000);

cuenta1.saldo = -100;
