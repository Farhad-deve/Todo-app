const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    themeToggleBtn.innerHTML = body.classList.contains('dark-theme') ? '<img src="images/icon-sun.svg" alt="Sun">' : '<img src="images/icon-moon.svg" alt="Moon">';
});

const todoTaskContainer = document.querySelector('.todo-task-container');
const todoInput = document.getElementById('todo-input');

let todoTaskList = [];
function AddNewTask() {
    let todoTaskid = Date.now();
    if (todoInput.value === '') {
        return;
    };
    const todoTask = document.createElement('div');
    todoTask.classList.add('todo-task', 'd-flex', 'align-i-center');
    todoTask.innerHTML = `
        <!-- Checkbox -->
        <input type="checkbox" class="checkbox task-checkbox" id="task-checkbox-${todoTaskid}" onclick="updateCount()">
        <label for="task-checkbox-${todoTaskid}" class="check-label cursor-pointer d-flex just-c-center align-i-center">
            <img src="images/icon-check.svg" alt="">
        </label>
        <!-- Task text -->
        <h3 class="font-w-400">${todoInput.value}</h3>
        <!-- Delete button or icon -->
        <button class="delete-task-btn cursor-pointer" id="delete-task-btn">
            <img src="images/icon-cross.svg" alt="">
        </button>
    `;
    todoTaskContainer.appendChild(todoTask);
    todoInput.value = '';
    todoTaskList.push(todoTask);
    updateCount();

    const deleteTaskBtn = todoTask.querySelector('.delete-task-btn');
    deleteTaskBtn.addEventListener('click', () => {
        todoTask.closest('.todo-task').remove();
        todoTaskList = todoTaskList.filter(task => task !== todoTask);
        updateCount();
    });

    const bottomBar = document.querySelector('.bottom-bar');
    if (todoTaskContainer !== '') {
        bottomBar.classList.remove('d-none');
        bottomBar.classList.add('d-flex')
    } else {
        bottomBar.classList.add('d-none')
        bottomBar.classList.remove('d-flex')
    }
}

todoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        AddNewTask();
        updateCount();
    }
});

const addNewtaskBtn = document.querySelector('.add-new-task-btn');
addNewtaskBtn.addEventListener('click', () => {
    AddNewTask();
    updateCount();
});

function updateCount() {
    const quantityLeft = document.querySelectorAll('.quantity-left');
    quantityLeft.forEach(element => {
        const activeTasks = todoTaskList.filter(task => !task.querySelector('.task-checkbox').checked);
        element.textContent = `${activeTasks.length} items left`;
    });
};


const showAllTasksBtn = document.querySelectorAll('.show-all');
const showActiveBtn = document.querySelectorAll('.show-active');
const showCompletedBtn = document.querySelectorAll('.show-completed');
const clearCompletedBtn = document.querySelectorAll('.clear-completed');

function showAllTasks() {
    todoTaskContainer.innerHTML = '';
    todoTaskList.forEach(task => {
        todoTaskContainer.appendChild(task);
    });
};

function showActiveTasks() {
    todoTaskContainer.innerHTML = '';
    const activeTasks = todoTaskList.filter(task => !task.querySelector('.task-checkbox').checked);
    activeTasks.forEach(task => {
        todoTaskContainer.appendChild(task);
    });
};

function showCompletedTasks() {
    todoTaskContainer.innerHTML = '';
    const completedTasks = todoTaskList.filter(task => task.querySelector('.task-checkbox').checked);
    completedTasks.forEach(task => {
        todoTaskContainer.appendChild(task);
    });
};

function clearCompletedTasks() {
    todoTaskList = todoTaskList.filter(task => !task.querySelector('.task-checkbox').checked);
    todoTaskContainer.innerHTML = '';
    todoTaskList.forEach(task => {
        todoTaskContainer.appendChild(task);
    });
};

showAllTasksBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        showAllTasks();
        showAllTasksBtn.forEach(btn => btn.classList.add('active'));
        showActiveBtn.forEach(btn => btn.classList.remove('active'));
        showCompletedBtn.forEach(btn => btn.classList.remove('active'));
    });
});

showActiveBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        showActiveTasks();
        showAllTasksBtn.forEach(btn => btn.classList.remove('active'));
        showActiveBtn.forEach(btn => btn.classList.add('active'));
        showCompletedBtn.forEach(btn => btn.classList.remove('active'));
    });
});

showCompletedBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        showCompletedTasks();
        showAllTasksBtn.forEach(btn => btn.classList.remove('active'));
        showActiveBtn.forEach(btn => btn.classList.remove('active'));
        showCompletedBtn.forEach(btn => btn.classList.add('active'));
    });
});

clearCompletedBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        clearCompletedTasks();
    });
});
