PLAN.md — Planejamento da Lista de Compras
1. Visão geral da solução

O projeto será desenvolvido como uma aplicação web simples, utilizando HTML, CSS e JavaScript puro.

Não será necessário instalar frameworks, bibliotecas ou ferramentas adicionais de programação.

Os dados serão armazenados localmente no navegador utilizando localStorage.

2. Estrutura de arquivos

A pasta do projeto terá a seguinte organização:

lista-compras-sdd/

SPEC.md
PLAN.md
TASKS.md
index.html
style.css
script.js
3. Responsabilidades dos arquivos
3.1 index.html

Será responsável pela estrutura da aplicação.

Elementos previstos:

Título Lista de Compras.
Campo de texto para digitar produtos.
Botão para adicionar produtos.
Área de exibição dos produtos.
Mensagem para lista vazia.
Referências aos arquivos CSS e JavaScript.
3.2 style.css

Será responsável pela aparência visual.

Definições previstas:

Cores da aplicação.
Tipografia.
Espaçamentos.
Formatação dos botões.
Aparência dos produtos.
Diferenciação visual de produtos comprados.
Adaptação para celulares e computadores.
3.3 script.js

Será responsável pelo funcionamento da aplicação.

Funções previstas:

Recuperar produtos salvos.
Adicionar novos produtos.
Validar nomes vazios.
Remover espaços externos.
Permitir produtos repetidos.
Marcar produtos como comprados.
Desmarcar produtos.
Excluir produtos.
Atualizar a lista na tela.
Salvar alterações no localStorage.
4. Modelo de dados

Cada produto será representado por um objeto JavaScript contendo:

id: identificador único.
name: nome do produto.
purchased: estado de compra.

Exemplo:

{ "id": "identificador-unico", "name": "Arroz", "purchased": false }

Os produtos serão armazenados em uma lista.

5. Estratégia de persistência

A aplicação utilizará localStorage.

A chave de armazenamento será:

lista-compras-sdd

O processo será:

Recuperar os dados ao abrir a aplicação.
Converter os dados JSON para objetos JavaScript.
Exibir os produtos recuperados.
Salvar automaticamente após adicionar produtos.
Salvar automaticamente após marcar ou desmarcar produtos.
Salvar automaticamente após excluir produtos.

Os estados dos produtos comprados também serão preservados.

6. Funcionamento da interface

O usuário deverá:

Digitar o nome do produto.
Clicar no botão Adicionar.
Visualizar o produto na lista.
Marcar a caixa de seleção para indicar que comprou.
Desmarcar para retornar ao estado anterior.
Clicar em Excluir para remover o produto.

Quando a lista estiver vazia, será apresentada uma mensagem informativa.

7. Execução local

A aplicação será executada no navegador.

A opção recomendada será utilizar a extensão Live Server do Visual Studio Code.

Alternativamente, poderá ser utilizado um servidor local simples com Python, caso esteja instalado.

Endereço de exemplo:

http://localhost:8000

8. Estratégia de testes

Serão realizados testes manuais para verificar:

Adição de produtos.
Bloqueio de nomes vazios.
Bloqueio de nomes contendo somente espaços.
Remoção de espaços externos.
Inclusão de produtos repetidos.
Marcação de produtos comprados.
Desmarcação de produtos.
Exclusão de produtos.
Persistência após atualizar a página.
Recuperação após fechar e reabrir a aplicação.
Funcionamento dos controles pelo teclado.
9. Restrições técnicas
Utilizar somente HTML, CSS e JavaScript.
Utilizar localStorage para persistência.
Não utilizar React.
Não utilizar Node.js.
Não utilizar frameworks.
Não utilizar bibliotecas externas.
Não utilizar backend.
Não utilizar banco de dados remoto.
10. Resultado esperado

Uma aplicação web simples, funcional e responsiva, capaz de gerenciar uma lista de compras e preservar os dados no mesmo navegador.