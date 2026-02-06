# Lista de Tarefas

App simples para criar, editar, marcar como concluida e excluir tarefas com data e hora.

## Como executar

- Abra o arquivo index.html no navegador.
- Clique em "Tarefa +" para abrir o formulario.
- Preencha a descricao e a data/hora e clique em "Salvar".

## Estrutura do projeto

- index.html: estrutura da pagina e do formulario.
- style.css: estilos e layout.
- script.js: logica da lista de tarefas.

## Fluxo principal (script.js)

- Inicializa referencias dos elementos do DOM.
- Ao clicar em "Tarefa +", abre o formulario e preenche a data/hora atual.
- Ao enviar o formulario, cria o item da lista com:
  - checkbox de concluida.
  - descricao.
  - data e hora formatadas.
  - botoes de editar/salvar e excluir.
- Ao clicar em "Editar", o texto vira editavel; ao clicar em "Salvar" ou Enter, finaliza.
- Ao clicar em "Excluir", remove o item da lista.

## Manutencao rapida

- Para mudar cores e layout, edite style.css.
- Para ajustar comportamento (ex.: validacoes), edite script.js.
- Para alterar campos do formulario, edite index.html.

## Notas

- O projeto nao usa build nem dependencias externas.
- O script e carregado no final do body para garantir que o DOM exista.
