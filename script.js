
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task Function
function addTask() {

    const taskText = taskInput.value.trim();

    // Check empty input
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new list item
    const li = document.createElement("li");

    li.textContent = taskText;

    // Complete Task Functionality
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    // Add task to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}

// Button click event
addTaskBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
