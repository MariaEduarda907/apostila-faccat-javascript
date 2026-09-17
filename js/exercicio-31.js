/*Ler 3 valores (A, B e C) representando as medidas dos lados de um triângulo e escrever se formam 
ou não um triângulo. OBS: para formar um triângulo, o valor de cada lado deve ser menor que a soma 
dos outros 2 lados. */

document.getElementById("ordemCrescenteValores").addEventListener("click", function () {

    let valorA = parseFloat(prompt("Digite um valor: "))
    let valorB= parseFloat(prompt("Digite um valor: "))
    let valorC = parseFloat(prompt("Digite um valor: "))


    if (valorA < valorB + valorC && valorB < valorA + valorC && valorC < valorA + valorB) {
        alert(`Os valores: ${valorA}, ${valorB}, ${valorC} formam um triângulo.`)
    } else {
        alert(`Os valores informados não formam um triângulo.`)
    }
})