const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");

let totalTasks = 0;

addTask.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const taskSpan = document.createElement("span");
    taskSpan.innerText = taskText;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.classList.add("complete-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    completeBtn.addEventListener("click", function () {
        taskSpan.classList.toggle("completed");

        if (completeBtn.innerText === "Complete") {
            completeBtn.innerText = "Undo";
        } else {
            completeBtn.innerText = "Complete";
        }
    });

    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
        totalTasks--;
        count.innerText = totalTasks;
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskSpan);
    li.appendChild(actions);

    taskList.appendChild(li);

    totalTasks++;
    count.innerText = totalTasks;

    taskInput.value = "";
    taskInput.focus();

});

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask.click();
    }
});