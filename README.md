# PROJECT TITLE

Task management

## PROJECT PURPOSE

This is designed to help users to create, organize, update,and manage their daily task efficiently

### Project is built on:

1. MongoDB – Database management
2. Express.js – Backend API development
3. React.js – Frontend user interface
4. Node.js – Server-side development

The main goal of this project is to practice full-stack development concepts.

---

# PLANNED FEATURES

1. User registration and login
2. Search and filter items
3. Create new task
4. update task
5. View all task
6. Mark as complete
---

# INSTALLATION INSTRUCTIONS

## 1. Install the following software:

* Node.js – Used to run JavaScript outside the browser and manage project dependencies using npm.
  Download: https://nodejs.org/en/download

* MongoDB Compass – Graphical user interface (GUI) for managing MongoDB databases.
  Download: https://www.mongodb.com/try/download/compass

* Postman – API development and testing tool.
  Download: https://www.postman.com/downloads/

* Visual Studio Code – Code editor for development.
  Download: https://code.visualstudio.com/download

---


### Backend


cd server
npm install


## 4. Start the application

### Start Backend

cd server
open the terminal
For adding task:
  node src/index.js command title
for help:
  node src/index.js
  node src/index.js help
for list:
  node src/index.js list

---

# USAGE INSTRUCTIONS

1. Open the application.
2. create a task
4. take help
5. Show all Task
---

# FOLDER STRUCTURE


CLI_Task-Manager/
│
├── client
│   ├── node_modules
│   ├── public
│   ├── src
│   │   ├── assets
│   │   │   ├── Images
│   │   │   └── Styles
│   │   ├── Components
│   │   ├── Hooks
│   │   ├── Pages
│   │   ├── Services
│   │   └── App.jsx
│
├── server
│   ├── Commands
|   |────AddCommand.js
|   |────HelpCommand.js
|   |────ListCommand.js
│   ├── Data
|   |────Task.json
│   ├── Services
|   |────TaskServices.js
│   ├── src
|   |────index.js
│   ├── Tests
│   └── utils
|   |────Validation.js


---

# CURRENT PROJECT STATUS

Development Stage

### Current Progress

* Git repository initialized
* Initial project structure created
* Frontend and backend folders created
* Basic configuration files added
* Development environment configured
* Add task, help and show all task

### Current limitations

Task data is currently stored in memory, lost when the application exits. Json file persistence will be added next.
### Upcoming Work

* Database connection
* Task CRUD operations
* Authentication System
* Frontend UI Developement
* Backend API Developement
---

# AUTHOR

Hadia Shahid
