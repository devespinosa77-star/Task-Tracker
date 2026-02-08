// Section 1: Task Form
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array 
// TODO: Call the render function to update the table with the new tasks. 

// Section 2: App State Variables
let tasks = []; // Array to store task objects

// Section 3.3: Cached Element References 
let taskForm;
let taskTable;

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM ready. Form in document?", document.getElementById("taskForm"));
    console.log("DOM ready. Table in document?", document.getElementById("taskTable"));

    taskForm = document.getElementById("taskForm"); // Caches the form element
    taskTable = document.getElementById("taskTable"); // Caches the table element
    
    // Event listener for form submission
    taskForm.addEventListener("submit", handleFormSubmission); // Adds an event listener form submissions and trigger the handleSubmission function

    // Call the init function to initialize the table
    init(); 

}); 

// Section 4: Functions and Event Listeners
// Function to handle form submissions 
function handleFormSubmission(event) {
    event.preventDefault(); // this function stops our form from reloading the page

    // TODO: Get form input values
    const taskName = document.getElementById("taskName").value;
    const taskDescription = document.getElementById("taskDescription").value;
    const taskDeadline = document.getElementById("taskDeadline").value;

    // TODO: Validate input fields
    if (!taskName || !taskDescription || !taskDeadline) {
        alert("Task name and deadline are required!");
        return;
    }

    // TODO: Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline });
    
    render(); 
}

// Function to render tasks to the table
function render() {
    // TODO: use array methods to create a new table row of data for each item in the array
    taskTable.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.name}</td>
            <td>${task.description}</td>
            <td>${task.deadline}</td>
            <td><button onclick="markTaskComplete(this)">Complete</button></td>
            <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
    `).join('');
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Render the table
}
