//1. Función constructora: CuentaBancaria
function CuentaBancaria(titular, saldoInicial) {
  this.titular = titular;
  this.saldoInicial = saldoInicial;
}

Object.assign(CuentaBancaria.prototype, {
  depositar: function (monto) {
    this.saldoInicial += monto;
    console.log(`Se han depositado: $${monto}.`);
  },
  extraer: function (monto) {
    monto > this.saldoInicial
      ? console.log("Fondos insuficientes.")
      : ((this.saldoInicial -= monto),
        console.log(`Se han extraído: $${monto}.`));
  },
  consultarSaldo: function () {
    return console.log(`Saldo actual: $${this.saldoInicial}`);
  },
});

cuenta1 = new CuentaBancaria("sanche", 2000);

cuenta1.extraer(3000);
