/*As maçãs custam R$ 1,30 cada se forem compradas menos de uma dúzia, e R$ 1,00 se forem 
compradas pelo menos 12. Escreva um programa que leia o número de maçãs compradas, calcule e 
escreva o custo total da compra.*/

document.getElementById("macas").addEventListener("click", function () {

    let macas = prompt("Digite a quantidade de maçãs compradas: ")

    if (Number(macas) >= 12) {
        alert("O custo total da compra é: R$ " + (Number(macas) * 1.00).toFixed(2))
    } else {
        alert("O custo total da compra é: R$ " + (Number(macas) * 1.30).toFixed(2))
    }
})
