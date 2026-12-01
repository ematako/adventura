import {handleHelloCommand} from "./hello-command.mjs";

const commands = {
    "hello": handleHelloCommand
};

export function handleCommand(text) {
    let array = text.split('&');
    if (!array || array.length === 0 ) {
        return;
    }
    console.log(array)
    const cmdName = array.shift();
    commands[cmdName]?.(array);
}