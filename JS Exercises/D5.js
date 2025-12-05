/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
const pets = ["dog", "cat", "hamster", "redfish"];
for (let i = 0; i < pets.length; i++) {
  console.log(pets[i]);
}

/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
pets.sort();
for (let i = 0; i < pets.length; i++) {
  console.log(pets[i]);
}

/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
for (let i = pets.length - 1; i >= 0; i--) {
  console.log(pets[i]);
}

/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/
let elemento = pets.shift();
pets.push(elemento);
for (let i = 0; i < pets.length; i++) {
  console.log(pets[i]);
}

/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
const cars = [
  {
    brand: "Ford",
    model: "Fiesta",
    color: "red",
    trims: ["titanium", "st", "active"],
  },
  {
    brand: "Peugeot",
    model: "208",
    color: "blue",
    trims: ["allure", "GT"],
  },
  {
    brand: "Volkswagen",
    model: "Polo",
    color: "black",
    trims: ["life", "style", "r-line"],
  },
];

for (let i = 0; i < cars.length; i++) {
  cars[i].licensePlate = "X8T703Q";
}
// NON SAPEVO SE DOVEVO METTERE TARGHE DIVERSE...NEL DUBBIO COMMENTO UN CODICE QUA SOTTO
/*cars[0].licensePlate = "X8T703Q";
cars[1].licensePlate = "K4UY03P"
cars[2].licensePlate = "BD105P77"*/
for (let i = 0; i < cars.length; i++) {
  console.log(cars[i]);
}

/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
const nuovo = {
  brand: "Ferrari",
  model: "Roma",
  color: "red",
  trims: ["base", "lusso", "pista"],
};
cars.push(nuovo);
for (let i = 0; i < cars.length; i++) {
  cars[i].trims.pop();
}

for (let i = 0; i < cars.length; i++) {
  console.log(cars[i]);
}

/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/
const justTrims = [];
for (let i = 0; i < cars.length; i++) {
  justTrims[i] = cars[i].trims[0];
}
for (let i = 0; i < justTrims.length; i++) {
  console.log(justTrims[i]);
}

/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/

console.log(cars.length); // dovrebbe esse 4...spero

let app;
for (let i = 0; i < cars.length; i++) {
  console.log("AUTO:", cars[i].brand, cars[i].color);
  app = cars[i].color.split("");
  if (app[0] === "b") {
    console.log("Fizz");
  } else {
    console.log("Buzz");
  }
}

/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/

const numericArray = [6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105];
let i = 0;

while (i < numericArray.length) {
  console.log(numericArray[i]);
  if (numericArray[i] === 32) {
    break;
  }
  i++;
}

/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
const charactersArray = ["g", "n", "u", "z", "d"]; // ho considerato di mettere la posizione di "a" a 1...quindi sommerò alla posizione +1
const pos = [];
for (let i = 0; i < charactersArray.length; i++) {
  switch (charactersArray[i]) {
    case "a":
      pos.push("1");
      break;
    case "b":
      pos.push("2");
      break;
    case "c":
      pos.push("3");
      break;
    case "d":
      pos.push("4");
      break;
    case "e":
      pos.push("5");
      break;
    case "f":
      pos.push("6");
      break;
    case "g":
      pos.push("7");
      break;
    case "h":
      pos.push("8");
      break;
    case "i":
      pos.push("9");
      break;
    case "j":
      pos.push("10");
      break;
    case "k":
      pos.push("11");
      break;
    case "l":
      pos.push("12");
      break;
    case "m":
      pos.push("13");
      break;
    case "n":
      pos.push("14");
      break;
    case "o":
      pos.push("15");
      break;
    case "p":
      pos.push("16");
      break;
    case "q":
      pos.push("17");
      break;
    case "r":
      pos.push("18");
      break;
    case "s":
      pos.push("19");
      break;
    case "t":
      pos.push("20");
      break;
    case "u":
      pos.push("21");
      break;
    case "v":
      pos.push("22");
      break;
    case "w":
      pos.push("23");
      break;
    case "x":
      pos.push("24");
      break;
    case "y":
      pos.push("25");
      break;
    case "z":
      pos.push("26");
      break;
    default:
      console.log("Non è una lettera valida");
  }
}
for (let i = 0; i < pos.length; i++) {
  console.log(pos[i]);
}
