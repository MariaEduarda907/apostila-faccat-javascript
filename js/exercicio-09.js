/*Escreva um algoritmo para ler o salário mensal atual de um funcionário e o percentual de reajuste. 
Calcular e escrever o valor do novo salário.*/

document.getElementById("salario").addEventListener("click", function () {

    let salario = prompt("Digite o seu salário mensal: ")
    let percReajuste = prompt("Digite o percentual de reajuste: ")
    
    let novoSalario = Number(salario) + (Number(salario) *  Number(percReajuste))/ 100


    alert("Seu novo salário é: " + novoSalario)
})