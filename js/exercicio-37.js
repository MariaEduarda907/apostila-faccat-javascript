/*Uma fruteira está vendendo frutas com a seguinte tabela de preços:
               Até 5 Kg                          Acima de 5 Kg
morango       R$ 2,50 por Kg                     R$ 2,20 por Kg
Maçã          R$ 1,80 por Kg                     R$ 1,50 por Kg
Se o cliente comprar mais de 8 Kg em frutas ou o valor total da compra ultrapassar R$ 25,00, receberá 
ainda um desconto de 10% sobre este total. Escreva um algoritmo para ler a quantidade (em Kg) de 
morangos e a quantidade (em Kg) de maças adquiridas e escreva o valor a ser pago pelo cliente. 
*/

document.getElementById("vendasFruteira").addEventListener("click", function () {

    let kgMorango = parseInt(prompt("Digite a quantidade de morangos (em Kg): "))
    let kgMaca = parseInt(prompt("Digite a quantidade de maças (em Kg): "))
    let totalKg = kgMorango + kgMaca

    if(kgMorango <= 5 && kgMaca <= 5){
        let precoMorango = kgMorango * 2.5
        let precoMaca = kgMaca * 1.8
        let totalPreco = precoMorango + precoMaca
        if(totalKg > 8 || totalPreco > 25){
            let desconto = totalPreco * 0.1
            let precoFinal = totalPreco - desconto
            alert(`O valor a ser pago pelo cliente é: R$ ${precoFinal.toFixed(2)}`)
        }
    } else{
        let precoMorango = kgMorango * 2.2
        let precoMaca = kgMaca * 1.5
        let totalPreco = precoMorango + precoMaca
        if(totalKg > 8 || totalPreco > 25){
            let desconto = totalPreco * 0.1
            let precoFinal = totalPreco - desconto
            alert(`O valor a ser pago pelo cliente é: R$ ${precoFinal.toFixed(2)}`)
        }
    }
})