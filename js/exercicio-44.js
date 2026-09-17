/*Escreva um algoritmo para ler 2 valores e se o segundo valor informado for ZERO, deve ser lido 
um novo valor, ou seja, para o segundo valor não pode ser aceito o valor zero e imprimir o resultado 
da divisão do primeiro valor lido pelo segundo valor lido. (utilizar a estrutura REPITA).*/

document.getElementById("valorRepita").addEventListener("click", function () {

    let valor1 = parseFloat(prompt("Digite o primeiro valor: "))
    let valor2 = parseFloat(prompt("Digite o segundo valor: "))

    while (valor2 === 0) {
        valor2 = parseFloat(prompt("O segundo valor não pode ser zero. Digite novamente: "))
    }

    let resultado = valor1 / valor2
    alert(`O resultado da divisão é: ${resultado}`)

})