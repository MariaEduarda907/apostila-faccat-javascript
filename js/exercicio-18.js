/* Ler o ano atual e o ano de nascimento de uma pessoa. Escrever uma mensagem que diga se ela 
poderá ou não votar este ano (não é necessário considerar o mês em que a pessoa nasceu).  */

document.getElementById("podeVotar").addEventListener("click", function () {

    let anoNascimento = parseInt(prompt("Digite o ano de nascimento: "))
    let anoAtual = new Date().getFullYear()
    let idade = anoAtual - anoNascimento

    if (idade >= 16) {
        alert("Pode votar")
    } else {
        alert("Não pode votar")
    }
})