"use strict";
const perguntas = [
  [
    "A embalagem que acompanha cada kit é um gasto de qual tipo?",
    [
      "Despesa fixa administrativa",
      "Custo variável unitário do kit",
      "Lucro unitário",
      "Receita de venda"
    ],
    1,
    "Como a embalagem integra cada kit, seu consumo total acompanha a quantidade de kits produzidos."
  ],
  [
    "Qual item é uma despesa variável de venda?",
    [
      "Aluguel mensal da loja",
      "Mensalidade fixa do sistema",
      "Comissão de 5% por venda",
      "Seguro anual contratado"
    ],
    2,
    "A comissão depende da venda e representa uma despesa comercial variável."
  ],
  [
    "O kit custa R$ 30. Taxas, cobertura de fixos e margem-alvo somam 40% do preço. Qual é o preço calculado?",
    [
      "R$ 42,00",
      "R$ 50,00",
      "R$ 70,00",
      "R$ 75,00"
    ],
    1,
    "O divisor é 1 − 0,40 = 0,60. O preço é R$ 30,00 ÷ 0,60 = R$ 50,00."
  ],
  [
    "Um produto custa R$ 80 e é vendido por R$ 100. Antes de outras despesas, qual é a diferença como percentual do preço?",
    [
      "20%",
      "25%",
      "80%",
      "125%"
    ],
    0,
    "A diferença é R$ 20,00. Sobre o preço, 20 ÷ 100 = 20%. Sobre o custo, 20 ÷ 80 = 25%."
  ],
  [
    "Um kit sai por R$ 50, tem custo variável de R$ 30 e taxas de venda de 10%. Qual é a margem de contribuição unitária?",
    [
      "R$ 5,00",
      "R$ 10,00",
      "R$ 20,00",
      "R$ 15,00"
    ],
    3,
    "As taxas são R$ 5,00. A contribuição unitária é 50 − 30 − 5 = R$ 15,00."
  ],
  [
    "Os gastos fixos mensais somam R$ 1.200 e cada unidade contribui com R$ 15. Qual é o ponto de equilíbrio?",
    [
      "18 unidades",
      "75 unidades",
      "80 unidades",
      "120 unidades"
    ],
    2,
    "Divida os gastos fixos pela contribuição unitária. 1.200 ÷ 15 = 80 unidades."
  ],
  [
    "A papelaria vende 200 kits por mês, cada um com contribuição de R$ 15. Os gastos fixos são R$ 1.200. Qual é o resultado operacional simplificado?",
    [
      "R$ 1.200,00",
      "R$ 1.800,00",
      "R$ 3.000,00",
      "R$ 10.000,00"
    ],
    1,
    "A contribuição total é 200 × 15 = R$ 3.000,00. Após os fixos, restam R$ 1.800,00."
  ],
  [
    "O preço cai de R$ 50 para R$ 45. O custo por kit fica em R$ 30 e as taxas em 10% da venda. Quanto a contribuição cai por unidade?",
    [
      "R$ 0,50",
      "R$ 4,50",
      "R$ 5,00",
      "R$ 10,50"
    ],
    1,
    "A contribuição passa de R$ 15,00 para 45 − 30 − 4,50 = R$ 10,50. A queda é de R$ 4,50."
  ],
  [
    "Um concorrente cobra R$ 45 por um kit parecido. Qual decisão faz sentido antes de mudar o preço?",
    [
      "Igualar o preço imediatamente",
      "Ignorar o preço do concorrente",
      "Comparar a oferta e simular contribuição e volume",
      "Usar o custo do concorrente como se fosse próprio"
    ],
    2,
    "Compare conteúdo do kit, serviços e condições. Calcule se a contribuição e o volume esperados cobrem os gastos fixos e sustentam o objetivo."
  ],
  [
    "A contribuição promocional é R$ 10,50 por kit. Qual é o menor volume inteiro para alcançar R$ 3.000 de contribuição total?",
    [
      "200 kits",
      "285 kits",
      "286 kits",
      "315 kits"
    ],
    2,
    "3.000 ÷ 10,50 ≈ 285,71. Arredonde para cima, pois 285 kits geram apenas R$ 2.992,50."
  ]
];
const el = id => document.getElementById(id);
const respostas = Array(perguntas.length).fill(null);
let atual = 0;
function desenhar(foco = true) {
  const [enunciado, opcoes] = perguntas[atual];
  const grupo = document.createElement("fieldset");
  const legenda = document.createElement("legend");
  legenda.tabIndex = -1;
  legenda.textContent = `Questão ${atual + 1} de ${perguntas.length} · ${enunciado}`;
  grupo.append(legenda);
  opcoes.forEach((texto, indice) => {
    const rotulo = document.createElement("label");
    rotulo.className = "option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "alternativa";
    radio.value = indice;
    radio.checked = respostas[atual] === indice;
    radio.addEventListener("change", () => {
      respostas[atual] = indice;
      el("aviso").textContent = "";
      progresso();
    });
    rotulo.append(radio, document.createTextNode(texto));
    grupo.append(rotulo);
  });
  el("pergunta").replaceChildren(grupo);
  el("aviso").textContent = "";
  el("voltar").disabled = atual === 0;
  el("avancar").textContent = atual === perguntas.length - 1 ? "Ver resultado" : "Avançar";
  progresso();
  if (foco) legenda.focus();
}
function progresso() {
  const total = respostas.filter(resposta => resposta !== null).length;
  el("progresso").value = total;
  el("andamento").textContent = `${total} de ${perguntas.length} respondidas`;
}
function mostrarResultado() {
  const total = perguntas.filter((pergunta, indice) => pergunta[2] === respostas[indice]).length;
  el("nota").textContent = `Você acertou ${total} de ${perguntas.length} (${total * 10}%)`;
  el("revisao").replaceChildren(...perguntas.map(([enunciado, opcoes, correta, comentario], indice) => {
    const bloco = document.createElement("article");
    const titulo = document.createElement("h3");
    titulo.textContent = `${indice + 1}. ${enunciado}`;
    bloco.append(titulo);
    const acertou = respostas[indice] === correta;
    [acertou ? "Correta" : "Incorreta", `Sua resposta · ${opcoes[respostas[indice]]}`, `Resposta correta · ${opcoes[correta]}`, comentario].forEach((texto, linha) => {
      const paragrafo = document.createElement("p");
      if (linha === 0) paragrafo.className = "status";
      paragrafo.textContent = texto;
      bloco.append(paragrafo);
    });
    return bloco;
  }));
  el("atividade").hidden = true;
  el("resultado").hidden = false;
  el("nota").focus();
}
el("form").addEventListener("submit", evento => {
  evento.preventDefault();
  if (respostas[atual] === null) {
    el("aviso").textContent = "Selecione uma alternativa para continuar.";
    el("pergunta").querySelector("input").focus();
    return;
  }
  if (atual === perguntas.length - 1) {
    mostrarResultado();
    return;
  }
  atual++;
  desenhar();
});
el("voltar").addEventListener("click", () => {
  atual--;
  desenhar();
});
el("refazer").addEventListener("click", () => {
  respostas.fill(null);
  atual = 0;
  el("resultado").hidden = true;
  el("atividade").hidden = false;
  desenhar();
});
desenhar(false);
