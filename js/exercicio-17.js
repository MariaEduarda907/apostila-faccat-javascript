/*Ler as notas da 1a. e 2a. avaliações de um aluno. Calcular a média aritmética simples e escrever 
uma mensagem que diga se o aluno foi ou não aprovado (considerar que nota igual ou maior que 6 o 
aluno é aprovado). Escrever também a média calculada. */

document.getElementById("mediaAluno").addEventListener("click", function () {

    let nota1 = prompt("Digite a primeira nota: ")
    let nota2 = prompt("Digite a segunda nota: ")

    let media = (Number(nota1) + Number(nota2)) / 2
    
    if (media >= 6) {
        alert("O aluno foi aprovado")
    } else {
        alert("O aluno foi reprovado")
    }

    alert("A média final do aluno é: " + media)
})