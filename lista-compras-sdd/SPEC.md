SPEC.md — Lista de Compras
1. Objetivo

Desenvolver um aplicativo web chamado Lista de Compras, que permita ao usuário organizar seus produtos de maneira simples e prática.

O usuário poderá adicionar produtos, marcar e desmarcar produtos como comprados e excluir produtos.

A aplicação deverá preservar os dados no mesmo navegador, mesmo depois de atualizar ou fechar a página.

2. Escopo do projeto

O aplicativo deverá:

Permitir adicionar produtos pelo nome.
Exibir todos os produtos cadastrados.
Permitir marcar produtos como comprados.
Permitir desmarcar produtos comprados.
Permitir excluir produtos individualmente.
Salvar automaticamente os dados no navegador.
Recuperar os dados ao abrir novamente a aplicação.
Apresentar uma interface simples e responsiva.
Utilizar HTML, CSS, JavaScript e localStorage.
3. Exclusões

O projeto não deverá possuir:

Sistema de login.
Cadastro de usuários.
Backend.
Banco de dados remoto.
Integração com supermercados.
Controle de preços.
Compartilhamento de listas.
Sincronização entre dispositivos.
Frameworks ou bibliotecas externas.
4. Requisitos funcionais
RF01 — Adicionar produtos

O sistema deverá permitir que o usuário digite o nome de um produto e adicione-o à lista.

RF02 — Validar produtos

O sistema deverá bloquear a inclusão de produtos com nome vazio ou contendo somente espaços.

RF03 — Remover espaços

O sistema deverá remover espaços desnecessários do início e do final do nome do produto.

RF04 — Permitir produtos repetidos

O sistema deverá permitir adicionar produtos com nomes iguais. Cada produto deverá ser tratado individualmente.

RF05 — Exibir produtos

O sistema deverá apresentar os produtos cadastrados na tela.

RF06 — Marcar como comprado

O usuário deverá conseguir marcar um produto como comprado.

RF07 — Desmarcar como comprado

O usuário deverá conseguir desmarcar um produto anteriormente marcado como comprado.

RF08 — Excluir produtos

O usuário deverá conseguir excluir individualmente qualquer produto da lista.

RF09 — Salvar dados

O sistema deverá salvar automaticamente os produtos e seus estados no localStorage.

RF10 — Recuperar dados

Ao atualizar ou reabrir a página no mesmo navegador, o sistema deverá recuperar os produtos e seus respectivos estados.

RF11 — Lista vazia

Quando não existirem produtos cadastrados, o sistema deverá apresentar uma mensagem informativa.

5. Regras de negócio
Todo produto deverá possuir um identificador único.
Todo produto novo deverá começar como não comprado.
Produtos repetidos serão permitidos.
Produtos com nomes vazios não serão permitidos.
Espaços externos do nome serão removidos.
Cada produto poderá ser marcado ou desmarcado independentemente.
A exclusão deverá afetar somente o produto selecionado.
Os produtos comprados deverão continuar marcados após atualizar a página.
As alterações deverão ser salvas automaticamente.
6. Casos de borda

O sistema deverá lidar com as seguintes situações:

Tentativa de adicionar um produto sem nome.
Tentativa de adicionar um nome contendo somente espaços.
Inclusão de nomes com espaços no início ou final.
Inclusão de produtos repetidos.
Lista sem produtos cadastrados.
Exclusão do último produto da lista.
Marcação e desmarcação de produtos.
Atualização da página com produtos cadastrados.
Fechamento e reabertura da página.
Dados inexistentes ou inválidos no armazenamento local.
7. Critérios de aceitação
CA01 — Adicionar produto

Dado que o usuário informou "Arroz", quando clicar em adicionar, o produto deverá aparecer na lista.

CA02 — Bloquear nome vazio

Dado que o campo está vazio, quando o usuário tentar adicionar, o sistema deverá bloquear a operação.

CA03 — Bloquear espaços

Dado que o campo contém somente espaços, o sistema deverá bloquear a inclusão.

CA04 — Remover espaços externos

Dado que o usuário digitou " Arroz ", o produto deverá ser armazenado como "Arroz".

CA05 — Permitir repetidos

Dado que já existe um produto chamado "Arroz", o usuário poderá adicionar outro produto com o mesmo nome.

CA06 — Marcar comprado

Quando o usuário marcar um produto, ele deverá apresentar visualmente o estado de comprado.

CA07 — Desmarcar comprado

Quando o usuário desmarcar um produto, ele deverá retornar ao estado de não comprado.

CA08 — Excluir produto

Quando o usuário excluir um produto, somente aquele produto deverá desaparecer da lista.

CA09 — Persistência

Quando o usuário atualizar a página, os produtos cadastrados deverão continuar disponíveis.

CA10 — Recuperação

Quando o usuário fechar e reabrir a aplicação no mesmo navegador, os produtos deverão ser recuperados.

CA11 — Preservar estado

Os produtos marcados como comprados deverão continuar marcados depois de atualizar a página.

CA12 — Estado vazio

Quando a lista não possuir produtos, deverá aparecer uma mensagem informativa.

CA13 — Acessibilidade básica

Os campos, botões e controles principais deverão permitir utilização por teclado.

8. Tecnologias
HTML5 para estrutura.
CSS3 para aparência.
JavaScript para funcionalidades.
localStorage para armazenamento.
9. Restrições técnicas
Não utilizar React.
Não utilizar Node.js.
Não utilizar frameworks.
Não utilizar bibliotecas externas.
Não utilizar backend.
Não utilizar banco de dados remoto.
Executar a aplicação diretamente no navegador.
10. Resultado esperado

Entregar uma aplicação web funcional de Lista de Compras, simples, organizada e responsiva, permitindo cadastrar, marcar, desmarcar e excluir produtos, com persistência dos dados no navegador.