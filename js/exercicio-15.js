/*Ler um valor e escrever se é positivo ou negativo (considere o valor zero como positivo).  */

document.getElementById("valorPositivoNegativo").addEventListener("click", function () {

    let valor = prompt("Digite um valor: ")

    if (Number(valor) >= 0) {
        alert("O número é positivo!")
    } else {
        alert("O número é negativo!")
    }
})