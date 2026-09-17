/*Escreva um algoritmo para ler uma temperatura em graus Fahrenheit, calcular e escrever o valor 
correspondente em graus Celsius (baseado na fórmula abaixo): 
             C           F - 32 
          ---------- = -----------
              5             9 
Observação: Para testar se a sua resposta está correta saiba que 100oC = 212F*/

document.getElementById("temperatura").addEventListener("click", function () {

    let grausF = parseFloat(prompt("Digite o valor da temperatura em Fahrenheit: "))
    let grausC = 5 * (grausF - 32) /9

    alert(`A temperatura em graus Celsius é: ${grausC}`)
})