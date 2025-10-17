let num1 = parseFloat(prompt("Ingresa el primer número:"));
let num2 = parseFloat(prompt("Ingresa el segundo número:"));
let num3 = parseFloat(prompt("Ingresa el tercer número:"));

// condicion para ver si los 3 numeros son iguales
if (num1 === num2 && num2 === num3) {
  console.log("Los tres números son iguales:", num1, num2, num3);
} else {
  // se guardan en un array
  let numeros = [num1, num2, num3];

  let mayorAMenor = [...numeros].sort((a, b) => b - a);

  let menorAMayor = [...numeros].sort((a, b) => a - b);

  console.log("De mayor a menor:", mayorAMenor.join(", "));
  console.log("De menor a mayor:", menorAMayor.join(", "));

  // Mostrarlo en el DOM
  document.write(`<p>De mayor a menor: ${mayorAMenor.join(", ")}</p>`);
  document.write(`<p>De menor a mayor: ${menorAMayor.join(", ")}</p>`);
}