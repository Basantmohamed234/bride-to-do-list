let addbtn = document.getElementById("add-btn");
let taskinput = document.getElementById("taskInput");
let taskList = document.getElementById("task-list");

addbtn.onclick = function () {
  addtask();
};

// Add task
function addtask() {
  const tasktext = taskinput.value.trim();

  if (tasktext === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: tasktext,
    completed: false,
    id: Date.now(),
  };

  savetolocal(task);
  display(task);
  taskinput.value = "";
}

// Create task
function display(task) {
  let li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;
  li.setAttribute("data-aos", "fade-right");
  

  li.innerHTML = `
    <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""} >
        <span class="task-text  ${task.completed ? "completed" : ""}">${task.text}</span>
        <button class="delete-btn">Delete</button>
      
    `;
  const checkbox = li.querySelector(".task-checkbox");
  checkbox.addEventListener("change", function () {
    const taskText = li.querySelector(".task-text");
    updateTaskStatus(task.id, checkbox.checked);

     if (checkbox.checked) {
      taskText.classList.add("completed");
    } else {
      taskText.classList.remove("completed");
    }
  
  });

  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    li.remove();
    deleteTaskFromStorage(task.id);
  });

  taskList.appendChild(li);
}

//update checkbox

function updateTaskStatus(id, completed) {
  let tasks = gettasks();
  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.completed = completed;
    }
    return task;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//save to local
function savetolocal(task) {
  let tasks = gettasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//get function from local
function gettasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  return tasks;
}

function loadTasks() {
  const tasks = gettasks();

  if (tasks.length === 0) {
    taskList.innerHTML = '<div class="empty-state">No tasks yet</div>';
  } else {
    tasks.forEach((task) => display(task));
  }
}
//delete from local storage
function deleteTaskFromStorage(id) {
  let tasks = gettasks();
  tasks = tasks.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

window.addEventListener("DOMContentLoaded", loadTasks);

//aos library
AOS.init({
  duration: 600,
  delay: 1 - 0,
  once: true,
});
