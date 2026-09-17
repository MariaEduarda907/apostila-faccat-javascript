/* Ler dois valores (considere que não serão lidos valores iguais) e escrever o maior deles. */

document.getElementById("maiorValor").addEventListener("click", function () {

    let valor1 = parseFloat(prompt("Digite o primeiro valor: "))
    let valor2 = parseFloat(prompt("Digite o segundo valor: "))

    if (valor1 > valor2) {
        alert(`O maior valor é: ${valor1}`)
    } else {
        alert(`O maior valor é: ${valor2}`)
    }
})