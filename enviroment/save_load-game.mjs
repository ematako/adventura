import { print } from "../lib/console/console.mjs";
import { Hero, refreshHeroHP } from "./hero/hero.mjs";
import { refreshInventory } from "./hero/inventory.mjs";
import { PlacesEnum, worldState, updateMap } from "./world.mjs";
import {changeGameState, gameStarted} from "../commands/start-command.mjs";
import {refreshHeroMoney} from "./hero/money.mjs";

function buildSaveObject() {
    return {
        hero: { ...Hero, inventory: [...Hero.inventory] },
        world: {
            roomItems: {
                [PlacesEnum.Gate]: [...worldState.roomItems[PlacesEnum.Gate]],
                [PlacesEnum.Hall]: [...worldState.roomItems[PlacesEnum.Hall]],
                [PlacesEnum.Tower]: [...worldState.roomItems[PlacesEnum.Tower]]
            },
            chestOpened: worldState.chestOpened,
            chestRewardMoney: worldState.chestRewardMoney
        }
    };
}

function applySaveObject(data) {
    if (!data?.hero || !data?.world) return false;

    const validPlaces = Object.values(PlacesEnum);
    const location = validPlaces.includes(data.hero.location)
        ? data.hero.location
        : PlacesEnum.Gate;

    Object.assign(Hero, data.hero, {
        location,
        inventory: [...(data.hero.inventory ?? [])]
    });

    Object.assign(worldState, data.world, {
        roomItems: {
            [PlacesEnum.Gate]: [...(data.world.roomItems?.[PlacesEnum.Gate] ?? [])],
            [PlacesEnum.Hall]: [...(data.world.roomItems?.[PlacesEnum.Hall] ?? [])],
            [PlacesEnum.Tower]: [...(data.world.roomItems?.[PlacesEnum.Tower] ?? [])]
        }
    });

    if (!gameStarted) {
        changeGameState()
    }
    refreshHeroMoney();
    refreshHeroHP();
    refreshInventory();
    updateMap();
    return true;
}

export function handleSaveCommand() {
    const jsonText = JSON.stringify(buildSaveObject(), null, 2);
    const blob = new Blob([jsonText], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "savegame.json";
    link.click();

    URL.revokeObjectURL(url);
    print("Hra uložena do savegame.json.");
}

export function handleLoadCommand() {
    if (gameStarted) {
        print("nemuzes načítat při hře.")
        return;
    }
    const input = document.querySelector("#save-file-input");
    if (!input) return;

    input.value = "";
    input.onchange = () => {
        const file = input.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result));
                if (applySaveObject(parsed)) {
                    print(`Hra načtena (${Hero.location}, zdraví ${Hero.health}/${Hero.maxHealth}, peníze: ${Hero.money}).`);
                } else {
                    print("Neplatný save soubor.");
                }
            } catch {
                print("Poškozený .json soubor.");
            }
        };
        reader.readAsText(file);
    };

    input.click();
}