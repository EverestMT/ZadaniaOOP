class SrodekTransportu {
  constructor(nazwa) {
    if (this.constructor === SrodekTransportu)
      throw new Error("Klasa jest abstrakcyjna");
    this.nazwa = nazwa;
  }

  poruszajSie() {
    throw new Error("Metoda musi być zaimplementowana");
  }
}

class Samolot extends SrodekTransportu {
  poruszajSie() {
    console.log(`${this.nazwa} leci w powietrzu`);
  }
}

class Auto extends SrodekTransportu {
  poruszajSie() {
    console.log(`${this.nazwa} jedzie po drodze`);
  }
}

class Lodz extends SrodekTransportu {
  poruszajSie() {
    console.log(`${this.nazwa} płynie po wodzie`);
  }
}

console.log("ZADANIE 4");
new Samolot("Boeing").poruszajSie();
new Auto("BMW").poruszajSie();
new Lodz("Yamaha").poruszajSie();

console.log("");
console.log("");