function calcularMedia() {
    // CRIA UMA REFERENCIA AOS ELEMENTOS DA PÁGINA
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var outMedia = document.getElementById("outMedia");
    var outSituacao = document.getElementById("outSituacao");

    //OBTEM OS CONTEUDOS DOS CAMPOS DE EDIÇÃO DA PÁGINA
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);

    //CALCULO DA MÉDIA DAS NOTA
    var media = (nota1 + nota2) / 2;
    //APRESENTE A MÉDIA (ALTERA O CONTEÚDO DO ELEMENTO outMEDIA)
    outMedia.textContent = "Média das Notas: " + media.toFixed(1);

    //Criar a condição
    if (media >= 6) {
        outSituacao.textContent = "Oloko Parabéns!" + nome + "! ,Você está Aprovado(A)";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Chapou grandão" + nome + "Infelizmente vc está Reprovado(a)";
        outSituacao.style.color = "red";
    }
}
//CRIA UMA REFERENCIA AO ELEMENTO btResultado (botão)
var btResultado = document.getElementById("btResultado");
//REGISTRA UM EVENDO ASSOCIADO AO BOTÃO, PARA CARREGAR A FUNÇÃO
btResultado.addEventListener("click",calcularMedia);
