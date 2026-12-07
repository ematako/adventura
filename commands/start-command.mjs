import {clear, print} from "../lib/console/console.mjs";
import {updateMap} from "../enviroment/world.mjs";

export function handleStartCommand() {
    clear()
    updateMap()
    print('Vítej,');
    print('Jmenuješ se pan Klimeš, jseš průměrný farmář.')
    print('Nacházíš se před zámkem (viz mapa).')
    print('(Napiš help na zobrazení všech komandů)')
}