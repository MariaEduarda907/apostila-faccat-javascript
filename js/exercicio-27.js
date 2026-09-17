/*Ler um valor e escrever se é positivo, negativo ou zero. */

document.getElementById("valorPositivoNegativoZero").addEventListener("click", function () {

    let valor = parseFloat(prompt("Digite um valor: "))

    if (valor > 0) {
        alert("O valor é positivo")
    } else if (valor < 0) {
        alert("O valor é negativo")
    } else {
        alert("O valor é zero")
    }
})