/*Escreva um algoritmo para ler o número total de eleitores de um município, o número de votos 
brancos, nulos e válidos. Calcular e escrever o percentual que cada um representa em relação ao total 
de eleitores.*/

document.getElementById("eleicao").addEventListener("click", function () {

    let eleitores = parseInt(prompt("Digite a quantidade de eleitores do municipio: "))
    let votosNulos = parseInt(prompt("Digite a quantidade de votos nulos: "))
    let votosBrancos = parseInt(prompt("Digite a quantidade de votos brancos: "))
    let votosValidos = parseInt(prompt("Digite a quantidade de votos válidos: "))

    let percNulos = (votosNulos / eleitores) * 100
    let percBrancos = (votosBrancos / eleitores) * 100
    let percValidos = (votosValidos / eleitores) * 100

    alert(`O percentual de votos nulos é: ${percNulos}%`)
    alert(`O percentual de votos brancos é: ${percBrancos}%`)
    alert(`O percentual de votos válidos é: ${percValidos}%`)
})