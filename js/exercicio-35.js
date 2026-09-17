/*Um posto está vendendo combustíveis com a seguinte tabela de descontos: 
Álcool: até 20 litros, desconto de 3% por litro; 
        acima de 20 litros, desconto de 5% por litro.
Gasolina: até 20 litros, desconto de 4% por litro;
         acima de 20 litros, desconto de 6% por litro. 
Escreva um algoritmo que leia o número de litros vendidos e o tipo de combustível (codificado da 
seguinte forma: A-álcool, G-gasolina), calcule e imprima o valor a ser pago pelo cliente sabendo-se 
que o preço do litro da gasolina é R$ 3,30 e o preço do litro do álcool é R$ 2,90.
*/

document.getElementById("calculoCombustivel").addEventListener("click", function () {

    let combustivel = prompt("Digite o tipo de combustível (A-álcool, G-gasolina): ")
    let litros = parseFloat(prompt("Digite a quantidade de litros desejados: "))

    if (combustivel === "A" || combustivel === "a") {
        let preco = litros * 2.9
        if (litros <= 20) {
            let precoFinal = preco - (litros * 2.90 * 0.97) // 3% de desconto
            alert(`O valor a ser pago é: R$ ${precoFinal.toFixed(2)}`)
        } else {
            let precoFinal = preco - (litros * 2.90 * 0.95) // 5% de desconto
            alert(`O valor a ser pago é: R$ ${precoFinal.toFixed(2)}`)
        }
    } else if (combustivel === "G" || combustivel === "g") {
        let preco = litros * 3.30
        if (litros <= 20) {
            let valor = preco -  (litros * 3.30 * 0.96) // 4% de desconto
            alert(`O valor a ser pago é: R$ ${valor.toFixed(2)}`)
        } else {
            let valor = preco - (litros * 3.30 * 0.94) // 6% de desconto
            alert(`O valor a ser pago é: R$ ${valor.toFixed(2)}`)
        }
    }
})