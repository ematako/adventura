import {print} from "../lib/console/console.mjs";
import {commands} from "./command-handler.mjs";

export function handleHelpCommand() {
    for (const [cmdName, handler] of Object.entries(commands)) {
       print(`${cmdName} : ${handler.name}`);
    }
}