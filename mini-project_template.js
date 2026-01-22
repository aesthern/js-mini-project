// 📦 Talassify Mini Project: To-Do List App (JavaScript Starter)

// DOM References
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');

// Load saved tasks from localStorage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
renderTodos();

// Add new task
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const task = input.value.trim();
  if (task === '') return;

  todos.push(task);
  saveTodos();
  renderTodos();
  input.value = '';
});


// Save to localStorage
function saveTodos() {
  localStorage.setItem('todos', todos);
}

// Display tasks
function renderTodos() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo;

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn'
    delBtn.textContent = '❌';
    delBtn.onclick = () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    };

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}
