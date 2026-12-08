import {handleHelloCommand} from "./hello-command.mjs";
import {handleStartCommand} from "./start-command.mjs";
import {handleHelpCommand} from "./help-command.mjs";
import {handleGotoCommand} from "./goto-command.mjs";
import {handleExitCommand} from "./exit-command.mjs";

import {gameStarted} from "./start-command.mjs";
import {print} from "../lib/console/console.mjs";

export const commands = Object.freeze({
    "hello": handleHelloCommand,
    "start": handleStartCommand,
    "help": handleHelpCommand,
    "goto": handleGotoCommand,
    "exit": handleExitCommand
});

export function handleCommand(text) {
    let array = text.split(' ');
    if (!array || array.length === 0 ) {
        return;
    }
    console.log(array)
    const cmdName = array.shift();
    if (!gameStarted && cmdName!=="start") {
        print("napiš start.")
        return;
    }
    commands[cmdName]?.(array);
}
