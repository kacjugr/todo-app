const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');
const THEME_STORAGE_KEY = 'todoAppTheme';

function applyTheme(theme) {
  const selectedTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', selectedTheme);
  const isDark = selectedTheme === 'dark';
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

initializeTheme();

function createTodoItem(text) {
  const listItem = document.createElement('li');
  listItem.className = 'todo-item animate-in';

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
    listItem.classList.add('deleting');
    listItem.addEventListener(
      'transitionend',
      () => {
        if (listItem.parentNode) {
          todoList.removeChild(listItem);
        }
      },
      { once: true }
    );
  });

  listItem.append(label, deleteButton);
  return listItem;
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = todoInput.value.trim();

  if (!value) {
    todoInput.focus();
    return;
  }

  const todoItem = createTodoItem(value);
  todoList.appendChild(todoItem);
  todoInput.value = '';
  todoInput.focus();
});
