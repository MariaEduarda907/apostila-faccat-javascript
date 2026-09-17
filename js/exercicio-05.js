/* Escreva um algoritmo para ler um valor (do teclado) e escrever (na tela) o seu antecessor.*/

document.getElementById("antecessor").addEventListener("click", function(){

    let numero = parseInt(prompt("Digite um número: "))
    let antecessor = numero - 1

    alert(`O antecessor de ${numero} é ${antecessor}`)
});
