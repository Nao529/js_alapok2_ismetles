import { afasArakFor, termekKiirasa } from "./fuggvenyek.js";
import { afasArakWhile } from "./fuggvenyek.js";

let uzenetElem = document.getElementById("uzenet"); //tipusa HTML DOM elem
let arLista = [123, 234, 345, 456, 567];

const afa = 0.27;

let eredmeny = afasArakFor(arLista);
console.log(eredmeny);


let lista = ["termek1", "termek2", "termek3", "termek4", "termek5"];
termekKiirasa(lista,uzenetElem)