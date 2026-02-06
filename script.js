// Elementos base da interface.
const form = document.getElementById("form-menu");
const addButton = document.querySelector("header button");
const resetButton = document.getElementById("reset-button");
const taskInput = document.getElementById("new-task");
const dateInput = document.getElementById("task-datetime");
const tasksList = document.getElementById("tasks-list");

// Gera o valor local para o input datetime-local.
const getLocalDatetimeValue = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localIso = new Date(now - offset).toISOString();
  return localIso.slice(0, 16);
};

// Converte o valor do input para uma string amigavel.
const formatDatetimeLabel = (datetimeValue) => {
  if (!datetimeValue) {
    return "";
  }

  const date = new Date(datetimeValue);
  if (Number.isNaN(date.getTime())) {
    return datetimeValue;
  }

  return date.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
};

// Garante que o campo de data/hora esteja preenchido ao abrir o form.
const ensureDefaultDatetime = () => {
  if (!dateInput.value) {
    dateInput.value = getLocalDatetimeValue();
  }
};

// Abre/fecha o form com animacao e prepara o foco.
addButton.addEventListener("click", () => {
  const isHidden = !form.classList.contains("is-open");
  form.classList.toggle("is-open", isHidden);
  if (isHidden) {
    ensureDefaultDatetime();
    taskInput.focus();
  }
});

// Fecha o form ao cancelar.
resetButton.addEventListener("click", () => {
  form.classList.remove("is-open");
});

// Cria e insere uma nova tarefa na lista.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  ensureDefaultDatetime();

  const taskText = taskInput.value.trim();
  if (!taskText) {
    return;
  }

  // Estrutura principal da tarefa.
  const taskItem = document.createElement("li");
  taskItem.className = "task-item";

  const taskRow = document.createElement("div");
  taskRow.className = "task-row";

  // Checkbox para marcar como concluida.
  const taskToggle = document.createElement("input");
  taskToggle.type = "checkbox";
  taskToggle.className = "task-toggle";
  taskToggle.addEventListener("change", () => {
    taskItem.classList.toggle("is-completed", taskToggle.checked);
  });

  const taskParagraph = document.createElement("p");
  taskParagraph.className = "task-text";
  taskParagraph.textContent = taskText;

  const taskDatetime = document.createElement("span");
  taskDatetime.className = "task-date";
  taskDatetime.textContent = formatDatetimeLabel(dateInput.value);

  // Acoes: editar/salvar e excluir.
  const taskActions = document.createElement("div");
  taskActions.className = "task-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "task-edit";
  editButton.textContent = "Editar";
  editButton.addEventListener("click", () => {
    const isEditing = taskItem.classList.toggle("is-editing");
    if (isEditing) {
      taskItem.dataset.originalText = taskParagraph.textContent;
      taskParagraph.contentEditable = "true";
      taskParagraph.focus();
      editButton.textContent = "Salvar";
      return;
    }

    const newText = taskParagraph.textContent.trim();
    if (!newText) {
      taskParagraph.textContent = taskItem.dataset.originalText || "";
    }

    taskParagraph.contentEditable = "false";
    taskItem.removeAttribute("data-original-text");
    editButton.textContent = "Editar";
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-delete";
  deleteButton.textContent = "Excluir";
  deleteButton.addEventListener("click", () => {
    taskItem.remove();
  });

  // Enter finaliza a edicao da tarefa.
  taskParagraph.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      editButton.click();
    }
  });

  taskActions.appendChild(editButton);
  taskActions.appendChild(deleteButton);
  taskRow.appendChild(taskToggle);
  taskRow.appendChild(taskParagraph);
  taskRow.appendChild(taskDatetime);
  taskItem.appendChild(taskRow);
  taskItem.appendChild(taskActions);
  tasksList.appendChild(taskItem);

  // Reseta o form e prepara o proximo cadastro.
  form.reset();
  ensureDefaultDatetime();
  taskInput.focus();
});
