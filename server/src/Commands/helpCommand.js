export default function helpCommand() {
    console.log("=== CLI Task Manager ===");
    console.log("Command Syntax:");
    console.log("   node src/index.js <command> [arguments]");
    console.log("=============");
    console.log("Available Commands:");
    console.log("   add <title>   Add a new task");
    console.log("   list          Display all tasks");
    console.log("   help          Show this help message");
    console.log("=============");
    console.log("Command Examples:");
    console.log('   node src/index.js add "Buy groceries"');
    console.log("   node src/index.js list");
    console.log("   node src/index.js help");
}