//výpis hodnot proměných
console.log("Wow první js chichi chci se zabít");

//proměnné
//datové typy umí js sám rozeznat, protože má dynamický typový systém

let number = 69; //celé číslo
let floatNumber = 69.67; //desetiné číslo
let message = "Těšíme se na smrt, vyproštění z js"; //řetězec
let isAdmin = true; //pravdivostní typ

//pole je datová struktura, která dokáže uložit více hodnot
let fruits = ["mango","pineapple", "raspberry","banana", "kiwi"];
let numbers = [10,-5,420,69,54,21,666,484956];
let mix = [true,3.59,"chleba",69];

//výpis do konzole
console.log("Number: " + numbers);
console.log("Float nubers: " + floatNumber);
console.log("String: " + message);
console.log("Bool: " + isAdmin);
console.log("Fruits: " + fruits);
console.log("Mix: " + mix);

//načtení hodnoty od uživatele

let numberA =Number(prompt("First number?"));
let numberB =Number(prompt("And the second number?"));
//výchozí číslo, které načteme od uživatele je řetězec, proto musíme hodnotu konvertovat na číslo
let result = numberA + numberB;
console.log("A + B = " + result);