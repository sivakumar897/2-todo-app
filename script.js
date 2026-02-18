let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask(){
    let input = document.getElementById("taskInput");
    if(!input.value) return;

    tasks.push({text: input.value, completed:false});
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value="";
    renderTasks();
}

function renderTasks(){
    let list = document.getElementById("taskList");
    list.innerHTML="";

    let filtered = tasks.filter(task=>{
        if(currentFilter==="active") return !task.completed;
        if(currentFilter==="completed") return task.completed;
        return true;
    });

    filtered.forEach((task,index)=>{
        let li=document.createElement("li");
        li.className=task.completed?"completed":"";
        li.innerHTML=`
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">❌</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("taskCount").textContent=
        tasks.filter(t=>!t.completed).length+" Active Tasks";
}

function toggleTask(index){
    tasks[index].completed=!tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function clearCompleted(){
    tasks = tasks.filter(task=>!task.completed);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function filterTasks(type){
    currentFilter=type;
    renderTasks();
}

renderTasks();
