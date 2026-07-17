
import Validation from "../utils/Validation.js";
import { createTask } from "../Services/TaskService.js";

export default function addCommand(commandArgs) {
    const title = commandArgs.join(" ");

    const error = Validation(title);

    if (error) {
        console.log(error.message);
        console.log("Usage:");
        console.log('  node src/index.js add "Task title"');
        return;
    }

    const task = createTask(title.trim());

    console.log("Task created successfully.");
    console.log(`ID: ${task.id}`);
    console.log(`Title: ${task.title}`);
    console.log(`Status: ${task.completed ? "Completed" : "Pending"}`);
}