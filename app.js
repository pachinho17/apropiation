let nombre = prompt("¿Cuál es tu nombre?");
let edad = prompt("¿Cuántos años tienes?");

console.log("Hola " + nombre + ", tienes " + edad + " años.");

let base = parseInt(prompt("Ingresa la base del rectángulo:"));
let altura = parseInt(prompt("Ingresa la altura del rectángulo:"));
let area = base * altura;

console.log("El área del rectángulo es: " + area);

let nota1 = parseInt(prompt("Ingresa la primera nota:"));
let nota2 = parseInt(prompt("Ingresa la segunda nota:"));
let nota3 = parseInt(prompt("Ingresa la tercera nota:"));
let promedio = (nota1 + nota2 + nota3) / 3;
console.log("El promedio de las notas es: " + promedio);

let pesos = parseInt(prompt("Ingresa el valor en pesos colombianos:"));
let dolares = pesos / 4000;
console.log(pesos + " COP equivalen a " + dolares + " USD");

let celsius = parseInt(prompt("Ingresa la temperatura en Celsius:"));
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + " °C equivalen a " + fahrenheit + " °F");

let lado = parseInt(prompt("Ingresa la longitud del lado del cuadrado:"));
let perimetro = 4 * lado;
console.log("El perímetro del cuadrado es: " + perimetro);

let numero = parseInt(prompt("Ingresa un número:"));
let doble = numero * 2;
let triple = numero * 3;
console.log("El doble de " + numero + " es " + doble);
console.log("El triple de " + numero + " es " + triple);