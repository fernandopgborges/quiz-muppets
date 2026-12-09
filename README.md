# Qual Muppet você é?

Quiz de personalidade feito para o grupo **Os Muppets**. São 15 perguntas de múltipla escolha e, no fim, o quiz diz qual dos cinco membros do grupo você é.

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

- Cada pergunta tem 4 respostas, e cada resposta está ligada a um membro.
- A resposta escolhida dá **3 pontos** para o membro principal e **1 ponto** de bônus para um segundo membro.
- Cada membro aparece 12 vezes como resposta principal e 12 vezes como bônus, então ninguém é favorecido.
- Em caso de empate, vence o membro que foi a resposta principal mais recentemente.
- A ordem das respostas é embaralhada a cada partida.

No resultado aparecem a descrição do perfil, estatísticas reais do grupo e a porcentagem de cada membro nas suas respostas.

## Celular

No celular, cada tela ocupa um quadro no formato **9:16**. O resultado é dividido em telas que se passam deslizando para o lado, como stories.

## Estrutura

```
quiz-muppets/
├── index.html    Estrutura das telas (abertura, perguntas e resultado)
├── styles.css    Visual e versão 9:16 para celular
├── script.js     Perguntas, perfis e lógica de pontuação
└── img/          Fotos dos membros
```

## Como editar

- **Perguntas:** lista `QUESTIONS` em `script.js`. Em cada resposta, `p` é quem recebe 3 pontos e `s` quem recebe 1.
- **Perfis:** objeto `PEOPLE` em `script.js` (título, descrição, estatísticas, frase, superpoder, ponto fraco e par ideal).
- **Fotos:** arquivos em `img/`, com o mesmo nome usado na lista `ORDER`.

Se mudar as perguntas, mantenha cada membro com o mesmo número de aparições para o quiz continuar equilibrado.

## Rodando localmente

Basta abrir o `index.html` no navegador. Não há dependências nem etapa de build. As fontes vêm do Google Fonts; sem internet, o quiz usa as fontes do sistema.
