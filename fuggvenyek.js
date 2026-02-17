
let uzenetElem = document.getElementById("uzenet"); //tipusa HTML DOM elem
console.log(uzenetElem);
uzenetElem.innerHTML = "asd";

/* let, const, var - ezzel deklaráljuk a változók, nincsenek típusok
hatókört jelölnek ki
*/
const afa = 0.27;

let a = 2;
let b = "3";
//let osszeg = a + b;
let osszeg = Number(a) + Number(b);

console.log(osszeg);
let hanyados = a / b;
console.log(hanyados);


let fizetekEAfat = false;
let ar = 1234;

/* ha fizetek áfát, akkor az áás árat irja ki, ha nem fizetek akkor áfátlan árat */
if (fizetekEAfat) {
    console.log(ar + ar * afa);
} else {
    console.log(ar);
}
/* összehasonlító operátor ===, mert az a típust is ellenőrzi */
if (2 === "2") {
    console.log(true);
} else {
    console.log(false);
}


export function afasArakWhile() {
    let index = 0;
    while (index < arLista.length) {
        console.log(arLista[index] + arLista[index] * afa);
        index++;
    }
}

export function afasArakFor(arLista) {
    let afasArLista = [];
    for (let index = 0; index < arLista.length; index++) {
        afasArLista.push(arLista[index] + arLista[index] * afa);
    }
    return afasArLista;
}

export function termekKiirasa(lista, szuloElem) {
  let tartalom = "<ul>";
  for (let index = 0; index < lista.length; index++) {
    tartalom += "<li>" + lista[index] + "</li>";
    
  }
  tartalom += "</ul>";
  console.log(tartalom);
  szuloElem.innerHTML = tartalom;
}
