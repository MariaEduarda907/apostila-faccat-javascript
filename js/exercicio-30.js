/*Ler 3 valores (considere que não serão informados valores iguais) e escrevê-los em ordem 
crescente.   */

document.getElementById("ordemCrescenteValores").addEventListener("click", function () {

    let valor1 = parseFloat(prompt("Digite um valor: "))
    let valor2= parseFloat(prompt("Digite um valor: "))
    let valor3 = parseFloat(prompt("Digite um valor: "))

    if (valor1 < valor2 && valor2 < valor3) {
        alert(`Os valores em ordem crescente são: ${valor1}, ${valor2}, ${valor3}`)
    } else if (valor1 < valor3 && valor3 < valor2) {
        alert(`Os valores em ordem crescente são: ${valor1}, ${valor3}, ${valor2}`)
    } else if (valor2 < valor1 && valor1 < valor3) {
        alert(`Os valores em ordem crescente são: ${valor2}, ${valor1}, ${valor3}`)
    } else if (valor2 < valor3 && valor3 < valor1) {
        alert(`Os valores em ordem crescente são: ${valor2}, ${valor3}, ${valor1}`)
    } else if (valor3 < valor1 && valor1 < valor2) {
        alert(`Os valores em ordem crescente são: ${valor3}, ${valor1}, ${valor2}`)
    } else {
        alert(`Os valores em ordem crescente são: ${valor3}, ${valor2}, ${valor1}`)
    }
})