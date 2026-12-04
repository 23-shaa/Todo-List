
// 1. Select HTML elements
const todoInput = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");
const emptyMessage = document.querySelector("#empty-message");

// 2. Add button click event
addBtn.addEventListener("click", addTask);

// 3. Enter key support
todoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// 4. Add task function
function addTask() {
    const taskText = todoInput.value.trim();

    // Check empty input
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Prevent duplicate tasks
    const existingTasks = todoList.querySelectorAll(".todo-item");

    for (let task of existingTasks) {
        const existingText = task.querySelector("span").textContent;

        if (existingText.toLowerCase() === taskText.toLowerCase()) {
            alert("This task already exists!");
            return;
        }
    }

    // Create a new task
    createTask(taskText);

    // Clear input
    todoInput.value = "";

    // Update empty message
    updateEmptyMessage();
}

// 5. Create task function
function createTask(taskText) {
    // Create li
    const li = document.createElement("li");
    li.classList.add("todo-item");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Append elements inside li
    li.append(checkbox, span, editBtn, deleteBtn);

    // Append li inside ul
    todoList.appendChild(li);

    // 6. Checkbox event
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed", checkbox.checked);
    });

    // 7. Edit button event
    editBtn.addEventListener("click", () => {
        const currentTask = span.textContent;

        const updatedTask = prompt(
            "Enter updated task:",
            currentTask
        );

        // Cancel clicked
        if (updatedTask === null) {
            return;
        }

        const newTask = updatedTask.trim();

        // Prevent empty task
        if (newTask === "") {
            alert("Task cannot be empty!");
            return;
        }

        // Prevent duplicate task while editing
        const allTasks = todoList.querySelectorAll(".todo-item");

        for (let task of allTasks) {
            if (task === li) {
                continue;
            }

            const otherTaskText =
                task.querySelector("span").textContent;

            if (otherTaskText.toLowerCase() === newTask.toLowerCase()) {
                alert("This task already exists!");
                return;
            }
        }

        // Update task text
        span.textContent = newTask;
    });

    // 8. Delete button event
    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateEmptyMessage();
    });
}

// 9. Empty message function
function updateEmptyMessage() {
    if (todoList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

// 10. Initial empty message check
updateEmptyMessage();
