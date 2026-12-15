import {changeGameState} from "./start-command.mjs";
import {Hero, resetHero} from "../enviroment/hero/hero.mjs";
import {resetWorld, updateMap} from "../enviroment/world.mjs";
import {print} from "../lib/console/console.mjs";
import {resetMoney} from "../enviroment/hero/money.mjs";

export function handleExitCommand() {
    endGame();
}
export function endGame() {
    changeGameState()
    Hero.location = undefined;
    updateMap();
    resetWorld();
    resetMoney();
    resetHero();
    document.querySelector("#health").textContent = "";
    document.querySelector("#inventory").textContent = "";
    document.querySelector("#money").textContent = "";
    print("Hra skončila.");
}