# Aura Pilates Studio — versão de referência da Parte II

## Abrir
1. Extrair o ZIP.
2. Abrir a pasta `Aura_Pilates_Studio_Parte_II` no Visual Studio Code.
3. Instalar a extensão **Live Server** (se ainda não estiver instalada).
4. Clicar com o botão direito em `index.html` e selecionar **Open with Live Server**.

**Não abrir diretamente com `file://`**, porque o `fetch()` de JSON local pode ser bloqueado pelo navegador.

## Funcionalidades
- `aulas.html`: listagem criada a partir de `data/aulas.json`, filtro de categoria, pesquisa por nome ou instrutora e contagem.
- `aula.html`: detalhe escolhido pelo URL ou pelo seletor, sem recarregar a página.
- `marcar.html`: validação HTML5, seleção automática da aula, criação de objeto e armazenamento em `localStorage` sob a chave `auraMarcacoes`.
- Mensagens de erro para falhas de carregamento e gravação.

## Limitações
- As marcações são **simuladas** e guardadas apenas no navegador; não são enviadas a um estúdio nem a um servidor.
- As aulas e os horários são dados de demonstração e devem ser confirmados pelo grupo.
- O código JavaScript e a estrutura da Parte II foram produzidos com assistência de IA. **O enunciado exige IA condicionada e proíbe que a lógica central e a arquitetura sejam geradas por IA**. Esta versão deve ser usada como referência para aprendizagem e adaptação, não apresentada como implementação independente do grupo. A declaração de IA deve ser verdadeira.
- Os PowerPoints devem ser consultados para confirmar se todas as instruções usadas foram efetivamente lecionadas.
