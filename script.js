function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskTime = document.getElementById("taskTime");

    let task = taskInput.value;

    if(task === ""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>
            ${task}
            <br>
            Date: ${taskDate.value}
            Time: ${taskTime.value}
        </span>

        <button onclick="completeTask(this)">
            Complete
        </button>

        <button onclick="editTask(this)">
            Edit
        </button>

        <button onclick="deleteTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function completeTask(button){
    button.parentElement.classList.toggle("completed");
}

function editTask(button){

    let li = button.parentElement;

    let text = prompt(
        "Edit Task",
        li.firstElementChild.innerText
    );

    if(text){
        li.firstElementChild.innerHTML = text;
    }
}

function deleteTask(button){
    button.parentElement.remove();
}