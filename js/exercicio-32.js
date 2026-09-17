/*Ler o nome de 2 times e o número de gols marcados na partida (para cada time). Escrever o nome 
do vencedor. Caso não haja vencedor deverá ser impressa a palavra EMPATE.  */

document.getElementById("timeVencedor").addEventListener("click", function () {

    let time1 = (prompt("Digite o nome do time 1: "))
    let time2 = (prompt("Digite o nome do time 2: "))
    let golsTime1 = parseFloat(prompt("Digite o número de gols do time 1: "))
    let golsTime2 = parseFloat(prompt("Digite o número de gols do time 2: "))



    if (golsTime1 > golsTime2) {
        alert(`O vencedor é: ${time1}`)
    } else if (golsTime2 > golsTime1) {
        alert(`O vencedor é: ${time2}`)
    } else {
        alert("EMPATE")
    }
})