# Aura Pilates Studio — Trabalho Prático PW (Parte I)

## Template de partida
**Lotus**, da uiCookies (https://uicookies.com/downloads/lotus/): Bootstrap 5, gratuito também para uso comercial.
O original tinha 2 páginas em inglês (`index.html` e `schedule.html`), para um estúdio de yoga, com paleta verde-salva.

## Alterações feitas ao template
- **Identidade:** logo da Aura, paleta nova (creme `#EEE4DA`, areia `#D8C4AC`, rosa-velho `#C8A49F`, bordô `#4D0E13`) e tipos de letra novos (Cormorant Garamond, Jost e Allura). As variáveis CSS passaram a ter nomes em português.
- **Conteúdo:** todo o texto foi reescrito em português, para um estúdio de pilates em Aveiro.
- **De 2 para 5 páginas:** `index.html`, `sobre.html`, `aulas.html` (listagem), `aula.html` (detalhe) e `marcar.html` (formulário).
- **Componentes Bootstrap no lugar do JavaScript próprio do template:**
  - menu: navbar + collapse;
  - testemunhos e galeria: carousel;
  - horário: nav-pills + tab-content;
  - perguntas frequentes: accordion;
  - breadcrumbs, badges, alert, ratio (vídeo) e grelha row/col.
  O ficheiro `js/main.js` do template foi retirado. Assim não há JavaScript que não tenha sido lecionado (o Bootstrap traz o seu próprio JS em `js/vendor/`).
- **Novas secções:** faixa bordô de chamada à ação, listagem de aulas com filtros, detalhe de aula, vídeo, perguntas frequentes e mapa.
- **Formulário:** a validação deixou de ser feita pelo JS do template e passou a usar só HTML5 (`required`, `type="email"`, `type="tel"` com `pattern`, `type="date"` com `min`/`max`, `type="number"` com `min`/`max`, `minlength`, `maxlength`, radio e checkbox obrigatórios). Os erros aparecem com `:user-invalid` em CSS.
- **Fotos:** as do estúdio Aura e algumas do template, com um filtro de cor quente (classe `.foto-quente`) para combinarem com a paleta.

## CSS nos três modos
| Modo | Onde |
|---|---|
| **Global** | `css/style.css`, ligado a todas as páginas |
| **Document** | bloco `<style>` no `<head>` de cada página |
| **Inline** | atributos `style="..."`, por exemplo no logo do rodapé, no alert de `aula.html` e na legenda do horário |

## Preparação para a Parte II
- **Listagem:** em `aulas.html` há 4 aulas de exemplo com a mesma estrutura, dentro de `<div id="lista-aulas">`.
- **Campos de cada aula** (para o futuro `data/aulas.json`):
  - `id` (texto)
  - `nome` (texto)
  - `imagem` (texto)
  - `categoria` (texto)
  - `nivel` (texto)
  - `duracao` (número, em minutos)
  - `instrutora` (texto)
  - `preco` (número)
  - `descricao` (texto)
  - `vagas` (número)
  - `horarios` (**array**, ex.: `["Seg 7:30", "Qua 7:30"]`)
  - `beneficios` (**array**)
- **Filtros:** em `aulas.html`, os botões de `#filtros-categoria` têm `data-categoria`, prontos para filtrar a listagem.
- **Detalhe:** em `aula.html`, a escolha faz-se na lista `#seletor-aula`. Os campos têm ids: `#detalhe-nome`, `#detalhe-imagem`, `#detalhe-categoria`, `#detalhe-descricao`, `#detalhe-nivel`, `#detalhe-duracao`, `#detalhe-instrutora`, `#detalhe-vagas`, `#detalhe-beneficios`, `#detalhe-horarios` e `#detalhe-preco`.
- **Formulário:** `#form-marcacao`, com o contentor `#mensagem-confirmacao` para a mensagem.
- **Outras áreas dinâmicas:** `#hero-titulo` e `#hero-texto` na página inicial, o horário (`#conteudo-horario`) e um valor calculado (por exemplo, o preço total consoante o número de pessoas no formulário).

## O que falta
- **Vídeo:** pôr um ficheiro em `video/aura-estudio.mp4` (página Sobre). Enquanto não existir, aparece só a imagem de capa.
- Substituir as fotos de banco de imagens por fotos próprias, se houver.
