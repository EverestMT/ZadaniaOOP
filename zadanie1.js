class KontoBankowe {
  #saldo = 0;

  depozyt(amount) {
    if (amount > 0) 
    {
        this.#saldo += amount;
    }
    else 
    {
        console.log("kwota musi być dodatnia");
    }
  }

  wyplata(amount) {
    if (amount > 0 && amount <= this.#saldo) 
    {
        this.#saldo -= amount;
    }
    else 
    { 
        console.log("nieprawidłowa kwota");
    }
  }

  get saldo() {
    return this.#saldo;
  }
}

const konto = new KontoBankowe();
konto.depozyt(500);
konto.wyplata(100);
console.log("ZADANIE 1");
console.log(konto.saldo);

console.log("");
console.log("");