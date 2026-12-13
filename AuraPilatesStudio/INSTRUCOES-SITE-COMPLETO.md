# Aura Pilates Studio — Website completo

## Como abrir
1. Extrair o ZIP.
2. Abrir a pasta no Visual Studio Code.
3. Usar a extensão **Live Server** para abrir `index.html` (o Fetch API não funciona normalmente com `file://`).

## Páginas
- `index.html`: página inicial, testemunhos e galeria fotográfica em carousel Bootstrap.
- `sobre.html`: sobre o estúdio.
- `aulas.html`: listagem dinâmica, filtros e horários (sem preçário).
- `aula.html`: detalhe dinâmico de uma aula (acessível pelos botões **Ver detalhe** das aulas; não aparece no menu principal).
- `precario.html`: planos e preços transferidos da página de aulas.
- `marcar.html`: formulário com validação e registo local de pedidos.

## Parte II
- `data/aulas.json`: dados das modalidades com campos de texto, números e arrays.
- `js/aulas.js`: Fetch API, filtros por categoria, pesquisa e construção de cartões DOM.
- `js/detalhe.js`: Fetch API, seleção de aula e detalhe dinâmico.
- `js/marcacao.js`: recolha de dados do formulário, JSON.stringify e localStorage.
- Mensagens de erro em caso de falha na leitura do JSON.

**Nota:** Os pedidos são guardados apenas no browser do visitante; não são enviados a um estúdio real. Os preços são valores ilustrativos já presentes no projeto original.
