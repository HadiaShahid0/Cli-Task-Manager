PROJECT TITLE: Task Management 
PROJECT PURPOSE:
  Task Manager is a task management application designed to help users to create, organize, update, and managetheir daily task efficiently.
  Project is built on:
   1)MongoDB => For Database Management
   2)Express.js=> For Backend
   3)React.js=> Frontend Interface
   4)Node.js=> Server side developement
  The main goal of this project is to practice the full stack developement concepts and build a complete task management system. 
PLANNED FEATURES:
 1) user registration and login
 2) Create new task
 3) view all task
 4) Update Task
 5) Mark as complete
 6) Seach and filter tasks
 7) Shows Task Periority Base
 8) Disable(What if the user don't need to do the task right now but in future)
INSTALLATION INSTRUCTIONS:
    1)Install these on device:
    • Node=> Used to run JavaScript outside the browser and manage project dependencies using npm. Download: https://nodejs.org/en/download
    • Mongo DB Compass=> Graphical user interface (GUI) for managing MongoDB databases. Download: https://www.mongodb.com/try/download/compass
    • PostMan=> API development and testing tool. Download: https://www.postman.com/downloads/
    • VS Code=> https://code.visualstudio.com/download?_exp_download=fb315fc982
    2)Download the dependencies:
    Frontend:
    	npm install react-router-dom
    Backend:
        cd server
        npm install 
    3)Setup Environment:
     create a .env file inside the server folder.
     Example:
       PORT=5000
       MONGO_URI=COnnection_String
    4) Start the application:
       Start Backend: 
        cd server
        npm run dev
       Start Frontend:
        cd client
        npm run dev
USAGE INSTRUCTIONS:
  1. Open the application
  2. Register new account
  3. Login
  4. Create and manage Task.'
  5. Update, delete, mark as important or Disable/unable for future use
FOLDER STRUCTURE:
Task-management:
|_ client
|____node_modules
|____public
|____src
|______assets
|________Images
|________Style
|______Components
|______Hooks
|______Pages
|______Services
|______App.jsx
|_server
|____Config
|____Controllers
|____Middleware
|____Models
|____Routes
|____server.js
CURRENT PROJECT STATUS: 
=>Development Stage

Current progress:
  Git repository initialized
  Initial project structure created
  Frontend and backend folders created
  Basic configuration files added
Upcoming work:
  Backend API development
  Database connection
  Authentication system
  Task CRUD operations
  Frontend UI development
AUTHOR NAME: Hadia Shahid
