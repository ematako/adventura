import {changeGameState} from "./start-command.mjs";
import {Hero} from "../enviroment/hero/hero.mjs";
import {updateMap} from "../enviroment/world.mjs";
import {print} from "../lib/console/console.mjs";

export function handleExitCommand() {
    changeGameState()
    Hero.location = undefined;
    document.querySelector("#health").textContent = "zátim nic";
    updateMap();
    print("Hra skončila.");
}