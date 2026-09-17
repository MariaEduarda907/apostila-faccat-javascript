/*Ler a hora de início e a hora de fim de um jogo de Xadrez (considere apenas horas inteiras, sem os 
minutos) e calcule a duração do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é 
de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte. */

document.getElementById("jogoDeXadrez").addEventListener("click", function () {

    let horaInicio = parseInt(prompt("Digite a hora de inicio do jogo (sem minutos): "))
    let horaFim = parseInt(prompt("Digite a hora de fim do jogo (sem minutos): "))

    if (horaInicio < horaFim) {
        let duracao = horaFim - horaInicio
        alert(`A duração do jogo foi de: ${duracao} horas`)
    } else if (horaInicio > horaFim) {
        let duracao = (24 - horaInicio) + horaFim
        alert(`A duração do jogo foi de: ${duracao} horas`)
    } else{
        alert("O jogo durou 24 horas")
    }
})