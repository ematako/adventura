import { print } from "../lib/console/console.mjs";
import { Hero } from "./hero/hero.mjs";
import { updateMap } from "./world.mjs";
import {changeGameState} from "../commands/start-command.mjs";

export const WIN_MONEY_GOAL = 100;

function resetToStoppedSession(label, message) {
    changeGameState();
    Hero.location = undefined;
    const healthEl = document.querySelector("#health");
    if (healthEl) {
        healthEl.textContent = "zátim nic";
    }
    updateMap();
    print(`${label}: ${message}`);
    print("Hra skončila. Napiš start pro novou hru.");
}

export function triggerWin(message = "Pan Klimeš dosáhl cíle a nashromáždil dostatek peněz!") {
    resetToStoppedSession("VÝHRA", message);
}

export function triggerLoss(message = "Pan Klimeš přišel o všechno zdraví.") {
    resetToStoppedSession("PROHRA", message);
}

export function checkGameOutcome() {
    if (Hero.health <= 0) {
        triggerLoss();
        return true;
    }

    if (Hero.money >= WIN_MONEY_GOAL) {
        triggerWin(`Pan Klimeš má ${Hero.money} peněz a vyhrál!`);
        return true;
    }

    return false;
}