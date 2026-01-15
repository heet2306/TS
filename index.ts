interface Task {
  id: number;
  text: string;
  completed: boolean;
}

const taskInput = document.getElementById('task-input') as HTMLInputElement;
const addBtn = document.getElementById('add-btn') as HTMLButtonElement;
const taskList = document.getElementById('task-list') as HTMLUListElement;

let tasks: Task[] = [];
let taskIdCounter = 0;

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const label = document.createElement('label');
    label.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask(text: string) {
  if (text.trim() === '') return;
  tasks.push({ id: taskIdCounter++, text, completed: false });
  renderTasks();
  taskInput.value = '';
  toggleButton();
}

function toggleTask(id: number) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
}

function deleteTask(id: number) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function toggleButton() {
  const trimmedValue = taskInput.value.trim();
  addBtn.disabled = trimmedValue === '';
}

addBtn.addEventListener('click', () => {
  addTask(taskInput.value);
});

taskInput.addEventListener('input', toggleButton);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !addBtn.disabled) {
    addTask(taskInput.value);
  }
});

toggleButton();
renderTasks();
