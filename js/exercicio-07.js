/* Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e dias e escreva a idade 
dessa pessoa expressa apenas em dias. Considerar ano com 365 dias e mês com 30 dias.*/

document.getElementById("calculoIdade").addEventListener("click", function(){

    let idade = prompt("Digite a sua idade: ")
    let meses = prompt("Digite a quantidade de meses desde seu ultimo aniversário: ")
    let dias =  prompt("Digite a quantidade de dias desde seu ultimo aniversário: ")

    let idadeEmDias = (Number(idade) * 365) + (Number(meses) * 30) + Number(dias)
    alert("A sua idade em dias é: " + idadeEmDias)
})