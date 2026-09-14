/*Uma revendedora de carros usados paga a seus funcionários vendedores um salário fixo por mês, 
mais uma comissão também fixa para cada carro vendido e mais 5% do valor das vendas por ele 
efetuadas. Escrever um algoritmo que leia o número de carros por ele vendidos, o valor total de suas 
vendas, o salário fixo e o valor que ele recebe por carro vendido. Calcule e escreva o salário final do 
vendedor. */

document.getElementById("salarioVendedor").addEventListener("click", function () {

    let salario = prompt("Digite o valor do salário fixo do vendedor: ")
    let carrosVendidos = prompt("Digite a quantidade de carros vendidos: ")
    let totalVendas = prompt("Digite o valor total das vendas: ")
    let comissao = prompt("Digite o valor de comissão por carro vendido: ")
    let salarioFinal = Number(salario) + (Number(carrosVendidos) * Number(comissao)) + (Number(totalVendas) * 0.05)

    alert("O salário final do vendedor é R$: " + salarioFinal)
})