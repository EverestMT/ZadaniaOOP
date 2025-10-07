class Osoba {
  static przedstawSie(imie, nazwisko) {
    if (nazwisko) 
    {
        return `Nazywam się ${imie} ${nazwisko}`;
    }
    return `Mam na imię ${imie}`;
  }
}

console.log("ZADANIE 2");
console.log(Osoba.przedstawSie("Krzysztof"));          
console.log(Osoba.przedstawSie("Bożydar", "Szyszka")); 

console.log("");
console.log("");
