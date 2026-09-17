/*Ler um valor e escrever se é positivo ou negativo (considere o valor zero como positivo).  */

document.getElementById("valorPositivoNegativo").addEventListener("click", function () {

    let valor = parseFloat(prompt("Digite um valor: "))

    if (valor >= 0) {
        alert(`O número é positivo!`)
    } else {
        alert(`O número é negativo!`)
    }
})