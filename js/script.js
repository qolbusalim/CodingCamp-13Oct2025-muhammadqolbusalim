const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const todoBody = document.getElementById('todo-body');
const deleteAllBtn = document.getElementById('delete-all');
const filterBtn = document.getElementById('filter');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');
let filterMode = localStorage.getItem('filterMode') || 'all'; // 'all' | 'pending' | 'done'

updateFilterButton();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert('Please fill in both fields.');
    return;
  }

  const newTodo = {
    id: Date.now().toString() + Math.floor(Math.random() * 1000),
    task,
    date,
    done: false
  };

  todos.push(newTodo);
  saveAndRender();

  taskInput.value = '';
  dateInput.value = '';
});

deleteAllBtn.addEventListener('click', () => {
  if (!todos.length) return;
  if (!confirm('Are you sure you want to delete ALL tasks?')) return;
  todos = [];
  saveAndRender();
});

filterBtn.addEventListener('click', () => {
  if (filterMode === 'all') filterMode = 'pending';
  else if (filterMode === 'pending') filterMode = 'done';
  else filterMode = 'all';
  localStorage.setItem('filterMode', filterMode);
  updateFilterButton();
  renderTodos();
});

function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  renderTodos();
}

function updateFilterButton() {
  if (filterMode === 'all') {
    filterBtn.textContent = 'FILTER: ALL';
  } else if (filterMode === 'pending') {
    filterBtn.textContent = 'FILTER: PENDING';
  } else {
    filterBtn.textContent = 'FILTER: DONE';
  }
}

function renderTodos() {
  todoBody.innerHTML = '';

  let shown = todos;
  if (filterMode === 'pending') {
    shown = todos.filter(t => !t.done);
  } else if (filterMode === 'done') {
    shown = todos.filter(t => t.done);
  }

  if (shown.length === 0) {
    todoBody.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
    return;
  }

  shown.forEach((todo) => {
    const tr = document.createElement('tr');

    const tdTask = document.createElement('td');
    tdTask.textContent = todo.task;

    const tdDate = document.createElement('td');
    const dateStr = todo.date ? (new Date(todo.date)).toLocaleDateString() : '-';
    tdDate.textContent = dateStr;

    const tdStatus = document.createElement('td');
    tdStatus.textContent = todo.done ? '✅' : '❌';

    const tdActions = document.createElement('td');

    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = todo.done ? 'Mark Pending' : 'Mark Done';
    toggleBtn.style.marginRight = '6px';
    toggleBtn.addEventListener('click', () => toggleDone(todo.id));

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteTodo(todo.id));

    tdActions.appendChild(toggleBtn);
    tdActions.appendChild(delBtn);

    tr.appendChild(tdTask);
    tr.appendChild(tdDate);
    tr.appendChild(tdStatus);
    tr.appendChild(tdActions);

    todoBody.appendChild(tr);
  });
}

function toggleDone(id) {
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) return;
  todos[idx].done = !todos[idx].done;
  saveAndRender();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveAndRender();
}

renderTodos();