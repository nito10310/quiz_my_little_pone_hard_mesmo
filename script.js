function corrigirQuiz() {
    let pontos = 0;

    if (document.querySelector('input[name="q1"]:checked')?.value === "A") pontos++;
    if (document.querySelector('input[name="q2"]:checked')?.value === "C") pontos++;
    if (document.querySelector('input[name="q3"]:checked')?.value === "B") pontos++;
    if (document.querySelector('input[name="q4"]:checked')?.value === "D") pontos++;
    if (document.querySelector('input[name="q5"]:checked')?.value === "C") pontos++;

    let mensagem = `Você acertou ${pontos} de 5 perguntas!`;

    if (pontos === 5) {
        mensagem += " 🦄 Você é um fã lendário de My Little Pony!";
    } else if (pontos >= 3) {
        mensagem += " ✨ Você conhece bastante da série!";
    } else {
        mensagem += " 😅 Hora de maratonar My Little Pony novamente!";
    }

    document.getElementById("resultado").innerText = mensagem;
}