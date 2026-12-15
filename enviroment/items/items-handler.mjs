import { print } from "../../lib/console/console.mjs";
import { Hero } from "../hero/hero.mjs";
import { refreshInventory } from "../hero/inventory.mjs";
import { PlacesEnum, worldState } from "../world.mjs";
import {checkGameOutcome} from "../game-outcome.js";
import {refreshHeroMoney} from "../hero/money.mjs";

function itemLocationCheck(itemName) {
    const currentRoomItems = worldState.roomItems[Hero.location] ?? [];
    return currentRoomItems.indexOf(itemName);
}

export function handlePickupCommand(args) {
    if (!args || args.length === 0) {
        print("Co chceš sebrat?");
        return;
    }

    const itemName = args[0].trim().toLowerCase();
    const currentRoomItems = worldState.roomItems[Hero.location] ?? [];
    const index = itemLocationCheck(itemName);

    if (index === -1) {
        print(`Věc "${itemName}" tady nikde neleží.`);
        return;
    }

    currentRoomItems.splice(index, 1);
    Hero.inventory.push(itemName);
    refreshInventory();
    print(`Sebral jsi: ${itemName}.`);
}

export function handleUseItemCommand(args) {
    if (!args || args.length === 0) {
        print("Co chceš použít? (např. use key)");
        return;
    }

    const target = args[0].trim().toLowerCase();

    if(useKeyCheck(target)) {
        return;
    }

    print(`Věc nebo cíl "${target}" teď nejde takto použít.`);
}

export function handleDropCommand(args) {
    if (!args || args.length === 0) {
        print("Co chceš odložit?");
        return;
    }

    const itemName = args[0].trim().toLowerCase();
    const index = Hero.inventory.indexOf(itemName);

    if (index === -1) {
        print(`Věc "${itemName}" nemáš v batohu.`);
        return;
    }

    Hero.inventory.splice(index, 1);
    worldState.roomItems[Hero.location] ??= [];
    worldState.roomItems[Hero.location].push(itemName);
    refreshInventory();
    print(`Odložil jsi: ${itemName}.`);
}

function useKeyCheck(key) {
    if (key === "key" || key === "chest") {
        if (Hero.location !== PlacesEnum.Tower) {
            print("Truhla je nahoře ve věži (tower).");
            return;
        }

        if (worldState.chestOpened) {
            print("Truhla ve věži už je otevřená a prázdná.");
            return;
        }

        const keyIndex = Hero.inventory.indexOf("key");
        if (keyIndex === -1) {
            print("Truhla je zamčená. Potřebuješ klíč (key), který je v hale (hall).");
            return;
        }

        Hero.inventory.splice(keyIndex, 1);
        worldState.chestOpened = true;
        Hero.money += worldState.chestRewardMoney;
        refreshInventory();
        refreshHeroMoney();

        print(`Odemkl jsi truhlu klíčem a získal +${worldState.chestRewardMoney} peněz! Celkem máš: ${Hero.money}.`);
        checkGameOutcome();
        return true;
    }
}

