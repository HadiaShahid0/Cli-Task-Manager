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

## 2. Install project dependencies

### Frontend


cd client
npm install


### Backend


cd server
npm install


---

## 3. Set up Environment Variables

Create a .env file inside the server folder.

Example:

env
PORT=5000
MONGO_URI=Your_MongoDB_Connection_String

---

## 4. Start the application

### Start Backend


cd server
npm run dev


### Start Frontend


cd client
npm run dev


---

# USAGE INSTRUCTIONS

1. Open the application.
2. Register a new account.
3. Log in to your account.
4. Create and manage Task.
5. Search or filter task by date.
6. update or remove task.
---

# FOLDER STRUCTURE


E-commerce/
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

### Upcoming Work

* Database connection
* Task CRUD operations
* Authentication System
* Frontend UI Developement
* Backend API Developement
---

# AUTHOR

Hadia Shahid
