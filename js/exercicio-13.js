/*Faça um algoritmo que leia três notas de um aluno, calcule e escreva a média final deste aluno. 
Considerar que a média é ponderada e que o peso das notas é 2, 3 e 5. Fórmula para o cálculo da média 
final é: 
                n1 * 2 + n2 * 3 + n3 * 5 
 mediafinal = -----------------------------------
                           10
*/

document.getElementById("mediaFinal").addEventListener("click", function () {

    let nota1 = prompt("Digite o valor da primeira nota: ")
    let nota2 = prompt("Digite o valor da segunda nota: ")
    let nota3 = prompt("Digite o valor da terceira nota: ")

    let media = (Number(nota1) * 2 + (Number(nota2) * 3) + (Number(nota3) * 5)) / 10

    alert("A média final do aluno é: " + media)
})