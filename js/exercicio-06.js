/*Escreva um algoritmo para ler as dimensões de um retângulo (base e altura), calcular e escrever a 
área do retângulo. */

document.getElementById("retangulo").addEventListener("click", function(){

    let base = prompt("Digite a base do retângulo: ")
    let altura = prompt("Digite a altura do retângulo: ")
    let area = Number(base) * Number(altura)

    alert("A área do retângulo é: " + area)
});
