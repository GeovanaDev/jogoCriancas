# 🎮 Mundo do Aprender — Jogo Educativo Infantil

Projeto educacional interativo desenvolvido para crianças do Ensino Fundamental, com atividades lúdicas de Português, Matemática e Inglês diretamente no navegador.

---

## 📌 Sobre o Projeto

O **Mundo do Aprender** é um jogo educativo desenvolvido como projeto de extensão da Estácio, com foco em alfabetização digital infantil. A versão atual inclui um sistema de rastreamento de desempenho e um painel de análise de dados, permitindo acompanhar a evolução do aluno em cada matéria.

---

## ✨ Funcionalidades

- 📚 **Português** — Exercícios de separação silábica, gramática e interpretação
- 🔢 **Matemática** — Problemas do cotidiano e operações matemáticas com digitação de resposta
- 🌎 **English** — Vocabulário de animais, cores e objetos do dia a dia
- 📊 **Painel de Desempenho** — Gráficos de acertos e erros por matéria, histórico de atividades e taxa de precisão
- 💾 **Salvamento automático** — O progresso fica salvo no navegador via localStorage

---

## 🗂️ Estrutura do Projeto

```
📁 jogoCriancass/
├── index.html                  # Página inicial
├── dashboard.html              # Painel de análise de desempenho
├── style.css                   # Estilo global
├── js/
│   └── tracker.js              # Sistema de rastreamento de dados
├── portugues/
│   ├── index.html
│   └── exercicios/ (01–10)
├── matematica/
│   ├── index.html
│   ├── exercicios/ (01–09)
│   └── operacoes/ (01–15)
└── ingles/
    ├── index.html
    └── exercicios/ (01–10)
```

---

## 📊 Painel de Análise de Dados

O painel de desempenho (`dashboard.html`) exibe:

- **Gráfico de barras** — Acertos × Erros por matéria (Chart.js)
- **Gráfico de rosca** — Distribuição geral de respostas
- **Barras de progresso** — Taxa de precisão por matéria
- **Histórico de atividade** — Registro das últimas respostas com data e hora
- **Reset de dados** — Opção de zerar o progresso

---

## 🚀 Como Usar

1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` no navegador
3. Escolha uma matéria e comece os exercícios
4. Acesse o **Painel de Desempenho** para ver sua evolução

Não é necessário instalar nada — funciona 100% no navegador.

---

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (animações, gradientes, layout responsivo)
- JavaScript (localStorage, rastreamento de dados)
- [Chart.js](https://www.chartjs.org/) — gráficos de análise de desempenho
- Google Fonts (Fredoka One, Nunito)

---

## 👩‍💻 Autora

Desenvolvido por **Geovana Teixeira**
Projeto de Extensão — Estácio
