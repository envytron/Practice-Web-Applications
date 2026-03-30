const express = require('express');
const db = require('./db');
const cors = require('cors'); // CORS = Cross-Origin Resource Sharing

const app = express();

// Middlewares
app.use(cors({
    origin: 'http://localhost:8080',
    credentials: true
}));

app.use(express.json());

// ------- Example Route -------
app.get('/', (req, res) => {
  res.send('Hello, world!');
});

// ------- Routes -------

// GET all tasks
app.get('/api/tasks/', async (req, res) => {
  try {
    const [tasks] = await db.query("SELECT * FROM tasks");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET an specific task
app.get('/api/tasks/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [results] = await db.query("SELECT * FROM tasks WHERE id = ?", [id]);
        if (results.length === 0) {
            res.status(404).json({ message: "Task not found" });
        } else {
            res.json(results[0]);
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST create a new task
app.post('/api/tasks/', async (req, res) => {
  const query = "INSERT INTO tasks(title, priority, isCompleted) VALUES(?, ?, ?)";
  const { title, priority } = req.body;
  try {
    const [result] = await db.query(query, [title, priority, false]); // Await means the contrart of wait, it will wait until the query is executed and then it will return the result, if we don't use await, it will return a promise and we will have to use .then() to get the result
    res.status(201).json({ id: result.insertId, title, priority, isCompleted: false });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update a specific task
app.put('/api/tasks/:id', async (req, res) => { // Async here means that we will be using await inside this function
    const { id } = req.params; // Get the task ID from the URL parameters
    const { title, priority, isCompleted } = req.body; // Get the updated task data from the request body
    try {
        const query = "UPDATE tasks SET title = ?, priority = ?, isCompleted = ? WHERE id = ?"; // SQL query to update the task
        const [result] = await db.query(query, [title, priority, isCompleted, id]); // Execute the query with the provided data
        res.json({ id, title, priority, isCompleted }); // Respond with the updated task data
        
    } catch (error) {
        res.status(500).json({ error: error.message }); // Handle any errors that occur during the database operation
    }
});

// DELETE a specific task
app.delete('/api/tasks/:id', async (req, res) => {
    const { id } = req.params; // Get the task ID from the URL parameters
    try {
        const query = "DELETE FROM tasks WHERE id = ?"; // SQL query to delete the task
        const [result] = await db.query(query, [id]); // Execute the query with the provided data
        res.json({ message: `Task ${id} deleted successfully` }); // Respond with a success message
    } catch (error) {
        res.status(500).json({ error: error.message }); // Handle any errors that occur during the database operation
    }
});


// ------- Execute server -------

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

// When putting "localhost/3000 in browser it works, but to see the html page we need to put "localhost/8080" if it
// said "This site can’t be reached localhost refused to connect. Try: Checking the connection Checking the proxy and the firewall ERR_CONNECTION_REFUSED"
// we need to run the command "npm run dev" in the terminal to start the development server and then we can access the html page at "localhost/8080"
// if it says: "PS C:\Users\Francisco Rosales\Documents\Practice Web Applications> npm run dev
//npm error Missing script: "dev"
//npm error
//npm error To see a list of scripts, run:
//npm error   npm run
//npm error A complete log of this run can be found in: C:\Users\Francisco Rosales\AppData\Local\npm-cache\_logs\2026-03-25T13_59_04_295Z-debug-0.log
//PS C:\Users\Francisco Rosales\Documents\Practice Web Applications> 

// then we need to add the following line to the package.json file in the "scripts" section: "dev": "vite" and then run "npm run dev" again in the terminal to start the development server and then we can access the html page at "localhost/8080"