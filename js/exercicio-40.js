/*Faça um algoritmo para ler: a descrição do produto (nome), a quantidade adquirida e o preço 
unitário. Calcular e escrever o total (total = quantidade adquirida * preço unitário), o desconto e o total 
a pagar (total a pagar = total - desconto), sabendo-se que: 
- Se quantidade <= 5 o desconto será de 2% 
 - Se quantidade > 5 e quantidade <=10 o desconto será de 3% 
 - Se quantidade > 10 o desconto será de 5% 
*/

document.getElementById("produtoQuantidadeDesconto").addEventListener("click", function () {

    let produto = prompt("Digite o nome do produto: ")
    let quantidade = parseInt(prompt("Digite a quantidade adquirida: "))
    let preco = parseFloat(prompt("Digite o preço unitário: "))
    let total = quantidade * preco

    if(quantidade <= 5){
        let percDesconto = 0.02
        let desconto = total * percDesconto
        let totalFinal = total - desconto
        alert(`Produto: ${produto} \nQuantidade: ${quantidade} \nPreço unitário: R$${preco.toFixed(2)} \nTotal: R$${total.toFixed(2)} \nDesconto: R$${desconto.toFixed(2)} \nTotal a pagar: R$${totalFinal.toFixed(2)}`)
    }else if(quantidade > 5 && quantidade <= 10){
        let percDesconto = 0.03
        let desconto = total * percDesconto
        let totalFinal = total - desconto
        alert(`Produto: ${produto} \nQuantidade: ${quantidade} \nPreço unitário: R$${preco.toFixed(2)} \nTotal: R$${total.toFixed(2)} \nDesconto: R$${desconto.toFixed(2)} \nTotal a pagar: R$${totalFinal.toFixed(2)}`)
    }else{
        let percDesconto = 0.05
        let desconto = total * percDesconto
        let totalFinal = total - desconto
        alert(`Produto: ${produto} \nQuantidade: ${quantidade} \nPreço unitário: R$${preco.toFixed(2)} \nTotal: R$${total.toFixed(2)} \nDesconto: R$${desconto.toFixed(2)} \nTotal a pagar: R$${totalFinal.toFixed(2)}`)
    }
})