const Osoba1 = {
  powitanie() {
    console.log(`Cześć, jestem ${this.imie}`);
  }
};

const Uczen = Object.create(Osoba1);

Uczen.oceny = [];

Uczen.dodajOcene = function(ocena) {
  this.oceny.push(ocena);
};

Uczen.srednia = function() {
  const suma = this.oceny.reduce((a, b) => a + b, 0);
  return (suma / this.oceny.length).toFixed(2);
};


const uczen1 = Object.create(Uczen);
uczen1.imie = "Kasia";
uczen1.dodajOcene(5);
uczen1.dodajOcene(4);
console.log("ZADANIE 3");
uczen1.powitanie();
console.log("Średnia ocen: " + uczen1.srednia()); 

console.log("");
console.log("");