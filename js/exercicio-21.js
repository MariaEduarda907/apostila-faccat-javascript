/*Ler a hora de início e a hora de fim de um jogo de Xadrez (considere apenas horas inteiras, sem os 
minutos) e calcule a duração do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é 
de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte. */

document.getElementById("jogoDeXadrez").addEventListener("click", function () {

    let horaInicio = prompt("Digite a hora de inicio do jogo (sem minutos): ")
    let horaFim = prompt("Digite a hora de fim do jogo (sem minutos): ")

    if (Number(horaInicio) < Number(horaFim)) {
        let duracao = Number(horaFim) - Number(horaInicio)
        alert("A duração do jogo foi de: " + duracao + " horas")
    } else if (Number(horaInicio) > Number(horaFim)) {
        let duracao = (24 - Number(horaInicio)) + Number(horaFim)
        alert("A duração do jogo foi de: " + duracao + " horas")
    } else{
        alert("O jogo durou 24 horas")
    }
})