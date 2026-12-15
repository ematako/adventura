import {clear, print} from "../lib/console/console.mjs";
import {updateMap} from "../enviroment/world.mjs";
import {resetHero} from "../enviroment/hero/hero.mjs";
import {resetWorld} from "../enviroment/world.mjs";
import {refreshInventory} from "../enviroment/hero/inventory.mjs";

export let gameStarted = false;

export function changeGameState() {
    gameStarted = !gameStarted;
}

export function handleStartCommand() {
    if (gameStarted) {
        print("Hra už běží");
        return;
    }
    clear();
    resetHero();
    resetWorld();
    updateMap();
    refreshInventory();
    gameStarted = true;
    print("Vítej,");
    print("Jmenuješ se pan Klimeš, jseš průměrný farmář.");
    print("Nacházíš se před zámkem (viz mapa). Tvým cílem je získat dostatek peněz.");
    print("(Napiš help na zobrazení všech komandů)");
}

