// State Array
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Save todos to LocalStorage
function saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Add Todo Functionality
function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    saveToLocalStorage();
    renderTodo();
}

// Delete Todo Functionality
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocalStorage();
    renderTodo();
}

// Edit Todo Functionality
function editTodo(id) {
    const todoToEdit = todos.find(todo => todo.id === id);
    if (!todoToEdit) return;

    const updatedText = prompt('Edit task:', todoToEdit.text);
    if (updatedText !== null && updatedText.trim() !== '') {
        todoToEdit.text = updatedText.trim();
        saveToLocalStorage();
        renderTodo();
    }
}

// Toggle Complete Status
function toggleComplete(id) {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveToLocalStorage();
        renderTodo();
    }
}

// Create Task Item DOM Element
function createTodoItem(todo) {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

    // Left Section: Checkbox & Text
    const contentDiv = document.createElement('div');
    contentDiv.className = 'todo-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleComplete(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    contentDiv.appendChild(checkbox);
    contentDiv.appendChild(span);

    // Right Section: Buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => editTodo(todo.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(contentDiv);
    li.appendChild(actionsDiv);

    return li;
}

// Render Todo List to UI
function renderTodo() {
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const todoElement = createTodoItem(todo);
        todoList.appendChild(todoElement);
    });
}

// Event Listeners
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();

    // Input Validation
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    addTodo(taskText);
    todoInput.value = '';
});

// Initial Render on Page Load
renderTodo();