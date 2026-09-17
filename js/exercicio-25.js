/*Faça um algoritmo para ler: número da conta do cliente, saldo, débito e crédito. Após, calcular e 
escrever o saldo atual (saldo atual = saldo - débito + crédito). Também testar se saldo atual for maior 
ou igual a zero escrever a mensagem 'Saldo Positivo', senão escrever a mensagem 'Saldo Negativo'*/

document.getElementById("contaCliente").addEventListener("click", function () {

    let conta = prompt("Digite o número da conta: ")
    let saldo = parseFloat(prompt("Digite o saldo: "))
    let debito = parseFloat(prompt("Digite o débito: "))
    let credito = parseFloat(prompt("Digite o crédito: "))
    let saldoAtual = saldo - debito + credito

    if (saldoAtual >= 0) {
        alert(`O saldo atual da conta ${conta} é: R$ ${saldoAtual.toFixed(2)}\nSaldo Positivo`)
    } else {
        alert(`O saldo atual da conta ${conta} é: R$ ${saldoAtual.toFixed(2)}\nSaldo Negativo`)
    }   
})