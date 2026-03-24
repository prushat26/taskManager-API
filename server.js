const express = require('express');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3001;
const FILE_PATH = './task.json';

app.use(express.json());

// --- HELPERS ---
// 1. Read data from the file
const getData = () => JSON.parse(fs.readFileSync(FILE_PATH, 'utf8'));

// 2. Save data back to the file (New function added here)
const saveData = (data) => fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));

// SANITATION MIDDLEWARE (Checks if required fields exist)
const validateTask = (req, res, next) => {
  const { title, description, completed, priority } = req.body;
  const validPriorities = ['low', 'medium', 'high'];

  if (!title || !description || typeof completed !== 'boolean') {
    return res.status(400).send("Missing title, description, or completion status");
  }
  if (priority && !validPriorities.includes(priority.toLowerCase())) {
    return res.status(400).send("Priority must be low, medium, or high");
  }

  next(); // Data is good, move to the next function
};


// --- ROUTES ---

// 1. Get all tasks
app.get('/tasks', (req, res) => {
  let { tasks } = getData();
  const { completed, sortBy } = req.query; // NEW: Access the ?completed= query param

  // NEW: Filter only if 'completed' is provided in the URL
  if (completed !== undefined) {
    const isCompleted = completed === 'true'; // Convert string "true" to boolean true
    tasks = tasks.filter(t => t.completed === isCompleted);
  }
  if (sortBy === 'createdAt') {
    tasks.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }
  res.json(tasks);
});

// 2. Get task by ID
app.get('/tasks/:id', (req, res) => {
  const { tasks } = getData(); 
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  task ? res.json(task) : res.status(404).send("Task not found");
});

// 3. Post a new task
app.post('/tasks', (req, res) => {
  const data = getData();
  const newTask = { id: data.tasks.length + 1,
    title: req.body.title,
    description: req.body.description,
    completed: req.body.completed || false,
    priority: (req.body.priority || 'medium').toLowerCase(),
    createdAt: new Date().toISOString()
  };

  data.tasks.push(newTask);
  saveData(data);  
  res.status(201).json(newTask);
});

// 4. Update an existing task
app.put('/tasks/:id', (req, res) => {
  const data = getData();
  const id = parseInt(req.params.id);
  const index = data.tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found"});
  }

  // Update the task at that position with the data from Postman
  data.tasks[index] = {
    ...data.tasks[index], // Keep old data (like the ID)
    ...req.body,
    priority: (req.body.priority || data.tasks[index].priority).toLowerCase()           // Overwrite with new data (title, description, completed)
  };
  
  saveData(data);
  res.json(data.tasks[index]);
});

// 5. Delete a task by ID
app.delete('/tasks/:id', (req, res) => {
  const data = getData();
  const id = parseInt(req.params.id);

  // Keep all tasks EXCEPT the one with the matching ID
  const originalLength = data.tasks.length;
  data.tasks = data.tasks.filter(t => t.id !== id);

  if (data.tasks.length === originalLength) {
    return res.status(404).send("Task not found");
  }

  saveData(data); // Save the smaller list back to task.json
  res.status(204).send(); // 204 means "Success, but no content to show"
});

// 6. Assign task priority level
app.get('/tasks/priority/:level', (req, res) => {
    const { tasks } = getData();
    const level = req.params.level.toLowerCase();

    const filteredTasks = tasks.filter(t => t.priority === level);
    res.json(filteredTasks);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
