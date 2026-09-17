/*Ler o salário fixo e o valor das vendas efetuadas pelo vendedor de uma empresa. Sabendo-se que 
ele recebe uma comissão de 3% sobre o total das vendas até R$ 1.500,00 mais 5% sobre o que 
ultrapassar este valor, calcular e escrever o seu salário total.*/

document.getElementById("salarioVendedor").addEventListener("click", function () {

    let salarioFixo = parseFloat(prompt("Digite o valor do salário fixo: "))
    let vendas = parseFloat(prompt("Digite o valor das vendas: "))

    if (vendas <= 1500) {
        let comissao = vendas * 0.03
        let salarioTotal = salarioFixo + comissao
        alert(`O salário total do vendedor é: R$ ${salarioTotal.toFixed(2)}`)
    } else {
        let comissao = (1500 * 0.03) + ((vendas - 1500) * 0.05)
        let salarioTotal = salarioFixo + comissao
        alert(`O salário total do vendedor é: R$ ${salarioTotal.toFixed(2)}`)
    }
})