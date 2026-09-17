/*Ler dois valores e imprimir uma das três mensagens a seguir: 
 ‘Números iguais’, caso os números sejam iguais 
 ‘Primeiro é maior’, caso o primeiro seja maior que o segundo; 
 ‘Segundo maior’, caso o segundo seja maior que o primeiro.   */

document.getElementById("compararValores").addEventListener("click", function () {

    let valor1 = parseFloat(prompt("Digite um valor: "))
    let valor2= parseFloat(prompt("Digite um valor: "))

   if (valor1 > valor2) {
        alert("O primeiro valor é maior")
    } else if(valor2 > valor1){
        alert("O segundo valor é maior")
    }else {
        alert("Valores iguais ")
    }
})