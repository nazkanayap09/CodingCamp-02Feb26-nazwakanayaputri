// Temporary storage for todo items
let todos = [];
// Variable untuk menyimpan status filter saat ini
let currentFilter = 'all';

// Function to add a new todo item
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value.trim() === '' || todoDate.value === '') {
        alert('Please enter both a todo item and a due date.');
    } else {
        const newTodo = {
            todo: todoInput.value.trim(),
            date: todoDate.value,
            completed: false // Default: tugas belum selesai
        };
        todos.push(newTodo);

        todoInput.value = '';
        todoDate.value = '';

        renderTodos();
    }
}

// Function untuk mengubah status tugas (selesai/belum) saat diklik
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// Function to render todo items to the DOM
function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    // Proses filter sebelum ditampilkan
    const filteredTodos = todos.filter(item => {
        if (currentFilter === 'active') return !item.completed;
        if (currentFilter === 'completed') return item.completed;
        return true; // Jika 'all', tampilkan semua
    });

    // Render item yang sudah difilter
    filteredTodos.forEach((item) => {
        // Cari index asli dari array 'todos' agar fungsi toggle tidak salah sasaran
        const originalIndex = todos.indexOf(item);
        
        todoList.innerHTML += `
        <li onclick="toggleTodo(${originalIndex})" style="cursor: pointer;">
            <p class="text-2xl ${item.completed ? 'line-through text-gray-400' : ''}">
                ${item.todo} <span class="text-sm text-gray-500">(${item.date})</span>
            </p>
            <hr />
        </li>`;
    });
}

// Function to delete all todo items
function deleteAllTodos() {
    todos = [];
    renderTodos();
}

// Function to filter todo items (IMPLEMENTED)
function filterTodos(status) {
    currentFilter = status; // Set status: 'all', 'active', atau 'completed'
    renderTodos();
}