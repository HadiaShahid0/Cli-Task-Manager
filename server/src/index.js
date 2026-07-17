import addCommand from "./Commands/addCommand.js"
import helpCommand from "./Commands/helpCommand.js"
import listCommand from "./Commands/listCommand.js"
const args=process.argv.slice(2)
const [command, ...commandArgs]=process.argv.slice(2)
if(!command){
    helpCommand()
    process.exit(0)
}
switch(command){
    case "add":
        addCommand(commandArgs)
        break;
    case "list":
        listCommand(commandArgs)
        break;
    case "help":
        helpCommand()
        break;
    default:
        console.log(`Unknown command: ${command}`);
        console.log('Run "node src/index.js help" to view available commands.');
}