# Primeira Aplicação React

Projeto desenvolvido com Vite e React aplicando conceitos de JSX, componentização, props, renderização de listas e Fragments.

## Como executar o projeto

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Inicie o servidor de desenvolvimento: `npm run dev`

---

## Reflexão (Parte 4)

### Diferença entre abordagem imperativa e declarativa

* **Abordagem Imperativa (JavaScript puro / DOM):** Você precisa instruir o navegador *passo a passo* sobre como alterar a interface. Por exemplo: selecionar um elemento (`document.getElementById`), criar uma tag (`document.createElement`), alterar seu texto e anexá-la manualmente à árvore DOM a cada mudança de estado.
* **Abordagem Declarativa (React):** Você descreve *o que* a interface deve parecer em um determinado estado, e o React se encarrega de atualizar a tela automaticamente quando os dados mudam, sem que você precise manipular nós do DOM manualmente.

### Por que o Virtual DOM otimiza a performance?

Manipular o DOM real do navegador diretamente é uma operação custosa, pois cada alteração pode forçar o navegador a recalcular estilos e redesenhar o layout da página inteira (*reflow* e *repaint*). 

O **Virtual DOM** é uma cópia leve da árvore DOM mantida em memória pelo React. Quando o estado da aplicação muda:
1. O React atualiza primeiro o Virtual DOM (que é extremamente rápido).
2. Ele compara a nova versão do Virtual DOM com a versão anterior (processo chamado de *Diffing*).
3. Identifica exatamente quais elementos sofreram alteração e atualiza **apenas** esses nós específicos no DOM real de uma só vez (*Reconciliation*), evitando renderizações desnecessárias e garantindo maior fluidez.
