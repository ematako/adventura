import {handleHelloCommand} from "./hello-command.mjs";

const obj = {
    "hello": handleHelloCommand
};

export  function Command(text) {
    let array = text.split(' ');
    if (!array || arr.length === 0 ) {
        return;
    }
    const cmdName = array.shift();
    commands[cmdName]?.(array);
}