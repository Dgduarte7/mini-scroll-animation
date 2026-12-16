# Scroll Animation

Caixas que entram deslizando pelas laterais conforme a página é rolada.

**[▶ Ver ao vivo](https://dgduarte7.github.io/mini-scroll-animation/)**

## Como funciona
O CSS deixa as caixas fora da tela (as ímpares à direita, as pares à esquerda). A cada rolagem, o JavaScript mede a posição de cada caixa com `getBoundingClientRect` e adiciona a classe `show` quando ela passa de 80% da altura da janela.

## O que pratiquei
- Evento de `scroll`
- Posição de elementos com `getBoundingClientRect`
- Animação com `transform` e `transition`
- Seletor `:nth-of-type(even)` para alternar o lado

## Tecnologias
HTML5 · CSS3 · JavaScript (sem bibliotecas)

## Estrutura
```
index.html   estrutura da página
style.css    visual e animações
script.js    interação (comentado linha a linha)
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Créditos
Exercício feito a partir do curso **50 Projects in 50 Days** (Brad Traversy e Florin Pop), com comentários e anotações em português.

---
Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)
