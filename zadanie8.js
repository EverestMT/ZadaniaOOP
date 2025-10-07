class KalkulatorProsty {
  static dodaj(a, b) { 
    return a + b; 
  }

  static odejmij(a, b) { 
    return a - b; 
  }

  static pomnoz(a, b) { 
    return a * b; 
  }

  static podziel(a, b) { 
    return b !== 0 ? a / b : "Nie można dzielić przez zero"; 
  }
}

console.log("ZADANIE 8");
console.log(KalkulatorProsty.dodaj(5, 3));   
console.log(KalkulatorProsty.odejmij(5, 3));
console.log(KalkulatorProsty.pomnoz(2, 3));
console.log(KalkulatorProsty.podziel(10, 0)); 
console.log(KalkulatorProsty.podziel(10, 2)); 