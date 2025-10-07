class Artysta {
  tworzDzielo() {
    throw new Error("metoda abstrakcyjna");
  }
  kontempluj() {
    console.log("kontempluję");
  }
}

class Rzezbiarz extends Artysta {
  tworzDzielo() {
    console.log("Tworzę rzeźb.");
  }
}

class Malarz extends Artysta {
  tworzDzielo() {
    console.log("Maluję obraz");
  }
}

class Pisarz extends Artysta {
  tworzDzielo() {
    console.log("Piszę powieść");
  }
}

console.log("ZADANIE 6");
const artysci = [new Rzezbiarz(), new Malarz(), new Pisarz()];
artysci.forEach(a => {
  a.tworzDzielo();
  a.kontempluj();
});

console.log("");
console.log("");
