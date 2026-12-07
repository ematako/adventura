import {handleHelloCommand} from "./hello-command.mjs";
import {handleStartCommand} from "./start-command.mjs";
import {handleHelpCommand} from "./help-command.mjs";

export const commands = Object.freeze({
    "hello": handleHelloCommand,
    "start": handleStartCommand,
    "help": handleHelpCommand
});

export function handleCommand(text) {
    let array = text.split(' ');
    if (!array || array.length === 0 ) {
        return;
    }
    console.log(array)
    const cmdName = array.shift();
    commands[cmdName]?.(array);
}