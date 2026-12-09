TASKS.md — Lista de Compras
Objetivo

Dividir o desenvolvimento do aplicativo Lista de Compras em pequenas tarefas, seguindo a especificação SPEC.md e o planejamento PLAN.md.

Cada tarefa deverá ser implementada e testada antes de ser considerada concluída.

Tarefa 01 — Criar estrutura HTML

Arquivo: index.html

Atividades:

Criar a estrutura básica HTML5.
Definir o idioma português do Brasil.
Criar o título Lista de Compras.
Criar campo para digitar produtos.
Criar botão Adicionar.
Criar área de exibição da lista.
Criar mensagem para lista vazia.
Vincular os arquivos CSS e JavaScript.

Dependência: nenhuma.

Critério de conclusão: a página abre no navegador e apresenta os elementos principais.

Tarefa 02 — Criar estilos da aplicação

Arquivo: style.css

Atividades:

Definir cores e fontes.
Organizar os elementos da página.
Estilizar o campo de entrada.
Estilizar os botões.
Estilizar os produtos da lista.
Criar diferenciação visual para produtos comprados.
Adaptar a interface para telas pequenas.

Dependência: Tarefa 01.

Critério de conclusão: a interface apresenta aparência organizada em computadores e celulares.

Tarefa 03 — Preparar JavaScript

Arquivo: script.js

Atividades:

Selecionar os elementos HTML.
Criar a lista de produtos em memória.
Definir a chave de armazenamento.
Criar a função de renderização.

Dependência: Tarefa 01.

Critério de conclusão: o JavaScript consegue acessar os elementos da página e exibir a lista.

Tarefa 04 — Implementar adição de produtos

Arquivo: script.js

Atividades:

Capturar o envio do formulário.
Ler o nome digitado.
Remover espaços externos.
Bloquear nomes vazios.
Permitir nomes repetidos.
Criar identificador único para cada produto.
Adicionar o produto à lista.
Limpar o campo após adicionar.

Dependência: Tarefa 03.

Critério de conclusão: produtos são adicionados corretamente e nomes inválidos são bloqueados.

Tarefa 05 — Implementar marcação de produtos

Arquivo: script.js e style.css

Atividades:

Criar controle para marcar produtos comprados.
Permitir desmarcar produtos.
Atualizar visualmente o estado de cada produto.

Dependência: Tarefas 02, 03 e 04.

Critério de conclusão: o usuário consegue marcar e desmarcar produtos individualmente.

Tarefa 06 — Implementar exclusão

Arquivo: script.js

Atividades:

Criar botão Excluir em cada produto.
Identificar o produto selecionado.
Remover somente o produto correspondente.
Atualizar a interface.

Dependência: Tarefa 04.

Critério de conclusão: produtos podem ser excluídos individualmente, inclusive quando possuem nomes repetidos.

Tarefa 07 — Implementar armazenamento local

Arquivo: script.js

Atividades:

Salvar produtos no localStorage.
Recuperar produtos ao abrir a aplicação.
Preservar o estado de comprado.
Tratar dados inexistentes ou inválidos.

Dependência: Tarefas 04, 05 e 06.

Critério de conclusão: produtos e seus estados permanecem após atualizar ou reabrir a página no mesmo navegador.

Tarefa 08 — Implementar mensagem de lista vazia

Arquivo: script.js

Atividades:

Verificar se existem produtos cadastrados.
Exibir mensagem quando a lista estiver vazia.
Ocultar mensagem quando houver produtos.
Mostrar novamente após excluir o último produto.

Dependência: Tarefa 03.

Critério de conclusão: mensagem aparece e desaparece corretamente conforme o conteúdo da lista.

Tarefa 09 — Testar a aplicação

Arquivos: todos.

Atividades:

Testar adição de produtos.
Testar nomes vazios.
Testar espaços externos.
Testar produtos repetidos.
Testar marcação e desmarcação.
Testar exclusão.
Testar persistência.
Testar recuperação dos dados.
Testar controles pelo teclado.
Registrar resultados.

Dependência: Tarefas 01 a 08.

Critério de conclusão: todos os critérios de aceitação foram verificados e os resultados registrados como passou, falhou ou não testado.

Controle de progresso
Tarefa 01 — Estrutura HTML.
Tarefa 02 — Estilos.
Tarefa 03 — Preparação JavaScript.
Tarefa 04 — Adição de produtos.
Tarefa 05 — Marcação de produtos.
Tarefa 06 — Exclusão.
Tarefa 07 — Armazenamento local.
Tarefa 08 — Mensagem de lista vazia.
Tarefa 09 — Testes.
Regra de execução

Implementar uma tarefa por vez.

Após cada implementação:

Salvar os arquivos.
Executar a aplicação quando aplicável.
Testar o comportamento.
Corrigir possíveis erros.
Marcar a tarefa como concluída somente após validação.