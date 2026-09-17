/*A jornada de trabalho semanal de um funcionário é de 40 horas. O funcionário que trabalhar mais 
de 40 horas receberá hora extra, cujo cálculo é o valor da hora regular com um acréscimo de 50%. 
Escreva um algoritmo que leia o número de horas trabalhadas em um mês, o salário por hora e escreva 
o salário total do funcionário, que deverá ser acrescido das horas extras, caso tenham sido trabalhadas 
(considere que o mês possua 4 semanas exatas). */

document.getElementById("horaExtra").addEventListener("click", function () {

    let horasMes = parseInt(prompt("Digite a quantidade de horas trabalhadas no mês: "))
    let salarioHora = parseFloat(prompt("Digite o valor do salário por hora: "))

    if (horasMes > 160) {
        let horaRegular = 160
        let horaExtra = horasMes - horaRegular
        let salarioExtra = salarioHora * 1.5
        let salarioTotal = (salarioExtra * horaExtra) + (salarioHora * horaRegular)

        alert(`O salário total do funcionário é: R$ ${salarioTotal.toFixed(2)} (${horaRegular} horas regulares e ${horaExtra} horas extras)`)

    } else {
        let horaRegular = horasMes
        let horaExtra = 0
        let salarioTotal = (salarioHora * horaRegular)

        alert(`O salário total do funcionário é: R$ ${salarioTotal.toFixed(2)} (${horaRegular} horas regulares e ${horaExtra} horas extras)`)
    }
})