1) Run the application without a command.
    When i run the application without any command just write node src/index.js it shows the helpCommand.js content. 
    e.g:
    === CLI Task Manager ===
    Command Syntax:
    node src/index.js <command> [arguments]
    =============
    Available Commands:
    add <title>   Add a new task
    list          Display all tasks
    help          Show this help message
    =============
    Command Examples:
    node src/index.js add "Buy groceries"
    node src/index.js list
    node src/index.js help
2) Run the help command.
    node src/index.js help
    === CLI Task Manager ===
    Command Syntax:
    node src/index.js <command> [arguments]
    =============
    Available Commands:
    add <title>   Add a new task
    list          Display all tasks
    help          Show this help message
    =============
    Command Examples:
   node src/index.js add "Buy groceries"
   node src/index.js list
   node src/index.js help
3) Run an unknown command.
    node src/index.js h
    Unknown command: h
    Run "node src/index.js help" to view available commands.
4) Add a valid task.
    ode src/index.js add "Complete Node.js assignment"
    Task created successfully.
    ID: 1
    Title: Complete Node.js assignment
    Status: Pending
5) Add a task without quotes.
    node src/index.js add Complete Node.js assignment
    Task created successfully.
    ID: 1
    Title: Complete Node.js assignment
    Status: Pending
6) Add a task with no title.
    node src/index.js add
    Task title is required
    Usage:
        node src/index.js add "Task title"
7) Add a title containing only spaces.
    node src/index.js add "   "
    Task title is required
    Usage:
        node src/index.js add "Task title"
8) Add a title longer than 120 characters.
    node src/index.js add "I completed the Node js assignment.I work on these files: addCommand,helpCommand,listCommand, TaskServices, Validation,index.js "
    Task length is less than or equal to 120
    Usage:
        node src/index.js add "Task title"
9) Run the list command with no tasks.
    node src/index.js list
    No tasks found.
    Use the add command to create your first task.
