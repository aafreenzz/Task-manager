let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");

function saveTasks(){localStorage.setItem("tasks", JSON.stringify(tasks));}

function renderTasks(){
  taskList.innerHTML = "";
  let completed = 0;
  const now = new Date();

  tasks.forEach((task,index)=>{
    if(task.done) completed++;
    const li = document.createElement("li");

    // Smart due-date priority
    const dueDiff = task.dueDate ? (new Date(task.dueDate) - now)/86400000 : 100;
    if(dueDiff<1 && !task.done) task.priority = "High";

    li.classList.add(task.priority.toLowerCase());
    if(task.done) li.classList.add("completed");
    if(task.dueDate && new Date(task.dueDate)<now && !task.done) li.classList.add("overdue");

    li.innerHTML = `
      <div onclick="toggleTask(${index})">
        <strong>${task.text}</strong><br>
        <small>${task.category} | ${task.priority} | ${task.dueDate||""}</small>
      </div>
      <div class="actions">
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">🗑</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateProgress(completed);
}

function addTask(){
  const text = taskInput.value.trim();
  if(!text) return alert("Write something first 😑");
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;
  const category = document.getElementById("category").value;

  // Smart keyword detection
  let autoPriority = priority;
  if(/urgent|asap|important/i.test(text)) autoPriority = "High";

  tasks.push({text, priority: autoPriority, dueDate, category, done:false});
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function deleteTask(index){tasks.splice(index,1);saveTasks();renderTasks();}
function toggleTask(index){tasks[index].done = !tasks[index].done;saveTasks();renderTasks();}
function editTask(index){const t=prompt("Edit task:",tasks[index].text);if(t){tasks[index].text=t;saveTasks();renderTasks();}}
function searchTask(){const v=document.getElementById("search").value.toLowerCase();document.querySelectorAll("li").forEach(li=>{li.style.display = li.innerText.toLowerCase().includes(v) ? "flex" : "none";});}
function updateProgress(done){const percent = tasks.length ? (done/tasks.length)*100 : 0;document.getElementById("progressBar").style.width = percent+"%";}
function clearCompleted(){tasks = tasks.filter(t=>!t.done);saveTasks();renderTasks();}
function toggleTheme(){document.body.classList.toggle("dark");}

// Init
renderTasks();
