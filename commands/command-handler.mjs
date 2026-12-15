import {handleHelloCommand} from "./hello-command.mjs";
import {handleStartCommand} from "./start-command.mjs";
import {handleHelpCommand} from "./help-command.mjs";
import {handleGotoCommand} from "./goto-command.mjs";
import {handleExitCommand} from "./exit-command.mjs";
import {handleHealCommand} from "./heal-command.mjs";
import {handlePickupCommand, handleUseItemCommand, handleDropCommand} from "../enviroment/items/items-handler.mjs";
import  {handleSaveCommand, handleLoadCommand} from "../enviroment/save_load-game.mjs";

import {gameStarted} from "./start-command.mjs";
import {print} from "../lib/console/console.mjs";

export const commands = Object.freeze({
    "hello": handleHelloCommand,
    "start": handleStartCommand,
    "help": handleHelpCommand,
    "goto": handleGotoCommand,
    "exit": handleExitCommand,
    "heal": handleHealCommand,
    "pickup": handlePickupCommand,
    "drop": handleDropCommand,
    "use": handleUseItemCommand,
    "save": handleSaveCommand,
    "load": handleLoadCommand
});

const allowedBeforeStart = ["start", "load"];
export function handleCommand(text) {
    let array = text.split(' ');
    if (!array || array.length === 0 ) {
        return;
    }
    console.log(array) //debug
    const cmdName = array.shift();
    if (!gameStarted && !allowedBeforeStart.includes(cmdName)) {
        print("napiš start. anebo load")
        return;
    }
    commands[cmdName]?.(array);
}
