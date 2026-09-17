/*Ler 3 valores (considere que não serão informados valores iguais) e escrever a soma dos 2 
maiores.  */

document.getElementById("somaMaiorValor").addEventListener("click", function () {

    let valor1 = parseFloat(prompt("Digite um valor: "))
    let valor2= parseFloat(prompt("Digite um valor: "))
    let valor3 = parseFloat(prompt("Digite um valor: "))

    if (valor1 > valor3 && valor2 > valor1) {
        let soma = valor1 + valor2
        alert(`A soma dos 2 maiores valores é: ${soma}`)
    } else if (valor1 > valor2 && valor3 > valor1) {
        let soma = valor1 + valor3
        alert(`A soma dos 2 maiores valores é: ${soma}`)
    } else {
        let soma = valor2 + valor3
        alert(`O resultado da soma é: ${soma}`)
    }
})