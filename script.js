const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function createTodoItem(text) {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  const label = document.createElement('span');
  label.className = 'todo-text';
  label.textContent = text;
  label.title = 'Toggle completed';
  label.addEventListener('click', () => {
    listItem.classList.toggle('completed');
  });

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => {
    todoList.removeChild(listItem);
  });

  listItem.append(label, deleteButton);
  return listItem;
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = todoInput.value.trim();

  if (!value) {
    return;
  }

  const todoItem = createTodoItem(value);
  todoList.appendChild(todoItem);
  todoInput.value = '';
  todoInput.focus();
});
