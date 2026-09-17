/*Para o enunciado a seguir foi elaborado um algoritmo em Português Estruturado que contém 
erros, identifique os erros no algoritmo apresentado abaixo:
Enunciado: Tendo como dados de entrada o nome, a altura e o sexo (M ou F) de uma pessoa, calcule 
e mostre seu peso ideal, utilizando as seguintes fórmulas: 
 - para sexo masculino: peso ideal = (72.7 * altura) - 58 
 - para sexo feminino: peso ideal = (62.1 * altura) - 44.7 
inicio 
ler nome 
ler sexo 
se sexo = M então 
peso_ideal ? (72.7 * altura) - 58 
senão 
peso_ideal ? (62.1 * altura) – 44.7 
 fim_se 
escrever peso_ideal 
fim  */

document.getElementById("pesoIdeal").addEventListener("click", function () {

let nome = prompt("Digite o seu nome: ")
let sexo = prompt("Digite o seu sexo (M ou F): ")
let altura = parseFloat(prompt("Digite a sua altura: "))

if (sexo === "M" || sexo === "m") {
    let pesoIdeal = (72.7 * altura) - 58
    alert(`O peso ideal de ${nome} é: ${pesoIdeal.toFixed(2)} kg`)
} else {
    let pesoIdeal = (62.1 * altura) - 44.7
    alert(`O peso ideal de ${nome} é: ${pesoIdeal.toFixed(2)} kg`)
}
})