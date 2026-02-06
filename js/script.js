
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filterInput = document.getElementById('filterInput');


addBtn.addEventListener('click', function() {
    const taskValue = taskInput.value;
    const dateValue = dateInput.value;

    if (taskValue === "") {
        alert("Silakan isi catatan terlebih dahulu!");
        return;
    }

    
    const li = document.createElement('li');
    li.innerHTML = `
        <span><b>${taskValue}</b> <small>${dateValue}</small></span>
        <button class="del-btn">Del</button>
    `;

    
    li.querySelector('.del-btn').addEventListener('click', function() {
        li.remove();
    });

    
    todoList.appendChild(li);

   
    taskInput.value = "";
    dateInput.value = "";
});


filterInput.addEventListener('keyup', function() {
    const keyword = filterInput.value.toLowerCase();
    const allTasks = todoList.querySelectorAll('li');

    allTasks.forEach(task => {
        const text = task.innerText.toLowerCase();
        if (text.includes(keyword)) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
});