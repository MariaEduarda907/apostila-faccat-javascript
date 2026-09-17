/*Faça um algoritmo para ler: quantidade atual em estoque, quantidade máxima em estoque e 
quantidade mínima em estoque de um produto. Calcular e escrever a quantidade média ((quantidade 
média = quantidade máxima + quantidade mínima)/2). Se a quantidade em estoque for maior ou igual 
a quantidade média escrever a mensagem 'Não efetuar compra', senão escrever a mensagem 'Efetuar 
compra'. */

document.getElementById("estoque").addEventListener("click", function () {

    let quantEstoque = parseInt(prompt("Digite a quantidade atual em estoque: "))
    let quantMax = parseInt(prompt("Digite a quantidade máxima em estoque: "))
    let quantMin = parseInt(prompt("Digite a quantidade mínima em estoque: "))

    let quantMedia = (quantMax + quantMin) / 2

    if (quantEstoque >= quantMedia) {
        alert("Não efetuar compra")
    } else {
        alert("Efetuar compra")
    }
})