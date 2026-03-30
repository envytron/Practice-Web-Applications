const API_URL = 'http://localhost:3000/api/tasks/';

// CORS: Cross-Origin Resource Sharing
let toDoList = [];

// Fetch tasks from the API
async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        toDoList = data;
        console.log('Fetched tasks:', toDoList); //Recordar quitar este console.log después de verificar que los datos se están obteniendo correctamente
        renderTasks();
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

const renderTasks = () => {
    const taskslist = document.getElementById('tasks_list');
    taskslist.innerHTML = ''; // Clear the existing list before rendering new tasks
    toDoList.forEach(task => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${task.id}</td>
            <td>${task.title}</td>
            <td>${task.priority}</td>
            <td>${task.is_completed}</td>
        `;
        taskslist.appendChild(row);
    });
}

// Send new task info for saving it
const taskForm = document.getElementById('task-form');
taskForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent the default form submission behavior
    const title = document.getElementById('task').value; // Get the task title from the input field
    const priority = document.getElementById('priority').value; // Get the task priority from the select field

    const newTask = {
        title: title,
        priority: priority
    }

    try {
        const response = await fetch(API_URL, { // Make a POST request to the API to create a new task
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask) // Convert the new task object to a JSON string before sending it in the request body
        });

        if (response.ok) {
            fetchTasks(); // In simple and short words (ISSW), this will call the fetchTasks function to refresh the task list after successfully creating a new task
            alert('Task created successfully!'); // Show an alert to the user indicating that the task was created successfully
            taskForm.reset(); // Reset the form fields after successful submission
        }

    } catch (error) { // Handle any errors that occur during the fetch operation
        console.error('Error creating task:', error.message); // Log any errors that occur during the fetch operation
    }
});

// Call to fetch function
fetchTasks();

