Task Manager API is a lightweight task management system with advanced features like filtering, sorting, and priority levels. 

Its RESTful API architecture is built in Node.js runtime environment and runs on framework express.js. Full CRUD functionality is supported. Data persistence is enabled by a local json file.

//SETUP
*Ensure that Node.js is installed*
Initialise project using bash command:
    `npm init -y`

Install dependencies to handle server and routing:
    `npm install express`

Create database file in root directory following format:
{
  "tasks": []
}

Start the API using Node command:
    `node server.js`


//API TESTING
1. Get All Tasks
Endpoint: GET /tasks

Description: Retrieves a list of all tasks. Supports optional filtering and sorting.

Filter by Status: GET /tasks?completed=true

Sort by Date: GET /tasks?sortBy=createdAt

2. Get Task by ID
Endpoint: GET /tasks/:id

Description: Retrieves a single task object by its numeric ID.

Test: GET http://localhost:3001/tasks/1

3. Create a New Task
Endpoint: POST /tasks

Payload:

JSON
{
    "title": "Finish Documentation",
    "description": "Create the README file",
    "completed": false,
    "priority": "high"
}
Validation: Returns 400 if title/description are empty or priority is not low, medium, or high.

4. Update a Task
Endpoint: PUT /tasks/:id

Description: Updates an existing task. You only need to send the fields you wish to change.

Test: Send a PUT request to /tasks/1 with the updated JSON body.

5. Get Tasks by Priority
Endpoint: GET /tasks/priority/:level

Description: Returns all tasks matching the specified level (low, medium, or high).

Test: GET http://localhost:3001/tasks/priority/medium

6. Delete a Task
Endpoint: DELETE /tasks/:id

Description: Removes a task from the database.

Response: Returns 204 No Content on success.

🧪 Testing with Postman
Set the HTTP Method (GET, POST, etc.).

Enter the Request URL (e.g., http://localhost:3001/tasks).

For POST and PUT, go to the Body tab, select raw, and set the format to JSON.

Click Send and inspect the status code and response body.
