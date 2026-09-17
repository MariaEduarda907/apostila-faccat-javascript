/* Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e dias e escreva a idade 
dessa pessoa expressa apenas em dias. Considerar ano com 365 dias e mês com 30 dias.*/

document.getElementById("calculoIdade").addEventListener("click", function(){

    let idade = parseInt(prompt("Digite a sua idade: "))
    let meses = parseInt(prompt("Digite a quantidade de meses desde seu ultimo aniversário: "))
    let dias =  parseInt(prompt("Digite a quantidade de dias desde seu ultimo aniversário: "))

    let idadeEmDias = (idade * 365) + (meses * 30) + dias
    alert(`A sua idade em dias é: ${idadeEmDias}`)
})