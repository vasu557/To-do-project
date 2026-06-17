let task = document.getElementById("task");
let add = document.getElementById("add");
let clear = document.getElementById("clear");
let list = document.getElementById("list");

function createTask(text) {

    let div = document.createElement("div");
    div.classList.add("task");

    let p = document.createElement("p");
    p.innerText = text;

    let actions = document.createElement("div");
    actions.classList.add("actions");

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "✓";

    let upBtn = document.createElement("button");
    upBtn.innerText = "↑";

    let downBtn = document.createElement("button");
    downBtn.innerText = "↓";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    completeBtn.addEventListener("click", function () {
        p.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", function () {
        div.remove();
    });

    upBtn.addEventListener("click", function () {
        let previous = div.previousElementSibling;

        if (previous) {
            list.insertBefore(div, previous);
        }
    });

    downBtn.addEventListener("click", function () {
        let next = div.nextElementSibling;

        if (next) {
            list.insertBefore(next, div);
        }
    });

    actions.appendChild(completeBtn);
    actions.appendChild(upBtn);
    actions.appendChild(downBtn);
    actions.appendChild(deleteBtn);

    div.appendChild(p);
    div.appendChild(actions);

    list.appendChild(div);
}

function addTask() {

    let value = task.value.trim();

    if (value === "") {
        return;
    }

    createTask(value);

    task.value = "";
}

add.addEventListener("click", addTask);

task.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});

clear.addEventListener("click", function () {
    task.value = "";
});