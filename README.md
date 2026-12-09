# Qual Muppet você é?

Quiz de personalidade feito para o grupo **Os Muppets**. A cada partida são sorteadas 15 perguntas de múltipla escolha, de um banco de 30, e no fim o quiz diz qual dos cinco membros do grupo você é.

**Acesse:** [fernandopgborges.github.io/quiz-muppets](https://fernandopgborges.github.io/quiz-muppets/)

---

## Os resultados possíveis

| Membro    | Perfil                |
|-----------|-----------------------|
| Fernando  | O Criador de Aura     |
| Lorenzo   | O Caos Criativo       |
| Guilherme | O Crítico Literal     |
| Giovana   | A Sincerona Afiada    |
| Gabriela  | A Lenda Internacional |

Os perfis, bordões e estatísticas foram tirados de mais de 58 mil mensagens do grupo, de dezembro de 2025 a dezembro de 2026.

## Como funciona

- A cada partida, 15 das 30 perguntas são sorteadas, em ordem aleatória. Refazer o quiz gera um novo sorteio.
- Cada pergunta tem 4 respostas, e cada resposta está ligada a um membro. A ordem das respostas também é embaralhada.
- A resposta escolhida dá **3 pontos** para o membro principal e **1 ponto** de bônus para um segundo membro.
- No banco completo, cada membro aparece 24 vezes como resposta principal e 24 vezes como bônus.
- Como o sorteio pode favorecer alguém numa partida, a pontuação de cada membro é dividida pelo máximo que ele poderia fazer nas perguntas sorteadas. Assim todos têm a mesma chance.
- Em caso de empate, vence o membro que foi a resposta principal mais recentemente.

No resultado aparecem a descrição do perfil, estatísticas reais do grupo e a porcentagem de cada membro nas suas respostas.

## Celular

No celular, cada tela ocupa um quadro no formato **9:16**, sem rolagem. Se uma pergunta for longa demais para o aparelho, o texto diminui até caber. O resultado é dividido em telas que se passam deslizando para o lado, como stories.

## Estrutura

```
quiz-muppets/
├── index.html        Estrutura das telas (abertura, perguntas e resultado)
├── styles.css        Visual e versão 9:16 para celular
├── script.js         Perfis dos membros, sorteio e pontuação
├── questions.json    Banco de perguntas e respostas
└── img/              Fotos dos membros
```

## Como editar

- **Perguntas:** arquivo `questions.json`. Em cada resposta, `principal` é quem recebe 3 pontos e `bonus` quem recebe 1. O campo `perguntasPorPartida` define quantas são sorteadas.
- **Perfis:** objeto `PEOPLE` em `script.js` (título, descrição, estatísticas, frase, superpoder, ponto fraco e par ideal).
- **Fotos:** arquivos em `img/`, com o mesmo nome usado na lista `ORDER`.

Ao adicionar perguntas, tente manter cada membro com o mesmo número de aparições como principal e como bônus.

## Rodando localmente

Como as perguntas são carregadas do `questions.json`, o navegador não deixa abrir o `index.html` direto com dois cliques. É preciso um servidor local, por exemplo:

- a extensão **Live Server** do VS Code, ou
- o comando `python -m http.server` dentro da pasta, acessando `http://localhost:8000`.

Não há dependências nem etapa de build. As fontes vêm do Google Fonts; sem internet, o quiz usa as fontes do sistema.
