//Ler dois valores (considere que não serão lidos valores iguais) e escrevê-los em ordem crescente. 

document.getElementById("ordemCrescente").addEventListener("click", function () {

    let valor1 = prompt("Digite o primeiro valor: ")
    let valor2 = prompt("Digite o segundo valor: ")

    if (Number(valor1) < Number(valor2)) {
        alert("Os valores em ordem crescente são: " + valor1 + ", " + valor2)
    } else {
        alert("Os valores em ordem crescente são: " + valor2 + ", " + valor1)
    }
})