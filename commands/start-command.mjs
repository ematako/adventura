import {clear, print} from "../lib/console/console.mjs";
import {updateMap} from "../enviroment/world.mjs";
import {Hero, refreshHeroHP} from "../enviroment/hero/hero.mjs";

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
    Hero.location = "gate";
    updateMap();
    refreshHeroHP();
    gameStarted = true;
    print('Vítej,');
    print('Jmenuješ se pan Klimeš, jseš průměrný farmář.');
    print('Nacházíš se před zámkem (viz mapa).');
    print('(Napiš help na zobrazení všech komandů)');
}

