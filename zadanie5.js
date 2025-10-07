class Psowate {
  dajGlos() {
    console.log("???");
  }
}

class Szczeniak extends Psowate {
  dajGlos() {
    console.log("Szczeniak");
  }
}

class Pies extends Psowate {
  dajGlos() {
    console.log("Pies");
  }
}

class Wilk extends Psowate {
  dajGlos() {
    console.log("Wilk");
  }
}

console.log("ZADANIE 5");
const psy = [new Szczeniak(), new Pies(), new Wilk()];
psy.forEach(pies => pies.dajGlos());

console.log("");
console.log("");