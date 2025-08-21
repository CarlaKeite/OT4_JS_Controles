function classificarIdade() {
  const idade = parseInt(document.getElementById("idade").value);
  let mensagem = "";

  if (idade < 13) {
    mensagem = "Você é uma criança.";
  } else if (idade >= 13 && idade <= 17) {
    mensagem = "Você é um adolescente.";
  } else if (idade >= 18 && idade <= 64) {
    mensagem = "Você é um adulto.";
  } else {
    mensagem = "Você é um idoso.";
  }

  exibirMensagem(mensagem);
}

function jogoAdivinhacao() {
  const palpite = parseInt(document.getElementById("palpite").value);
  const numeroSorteado = Math.floor(Math.random() * 5) + 1;
  let mensagem = "";

  switch (palpite) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      if (palpite === numeroSorteado) {
        mensagem = `Parabéns! Você acertou! O número era ${numeroSorteado}.`;
      } else {
        mensagem = `Você errou! O número era ${numeroSorteado}.`;
      }
      break;
    default:
      mensagem = "Por favor, digite um número entre 1 e 5.";
  }

  exibirMensagem(mensagem);
}

function avaliarNota() {
  const nota = parseFloat(document.getElementById("nota").value);
  let mensagem = "";

  switch (true) {
    case (nota < 6):
      mensagem = "Reprovado.";
      break;
    case (nota >= 6 && nota <= 7):
      mensagem = "Recuperação.";
      break;
    case (nota > 7):
      mensagem = "Aprovado!";
      break;
    default:
      mensagem = "Digite uma nota válida.";
  }

  exibirMensagem(mensagem);
}

function exibirMensagem(texto) {
  document.getElementById("saida").textContent = texto;
}
