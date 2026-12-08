import {clear, print} from "../lib/console/console.mjs";
import {updateMap} from "../enviroment/world.mjs";

export let gameStarted = false;

export function changeGameState() {
    gameStarted = false;
}

export function handleStartCommand() {
    if (gameStarted) {
        print("Hra už běží");
        return;
    }
    clear();
    updateMap();
    gameStarted = true;
    print('Vítej,');
    print('Jmenuješ se pan Klimeš, jseš průměrný farmář.');
    print('Nacházíš se před zámkem (viz mapa).');
    print('(Napiš help na zobrazení všech komandů)');
}

