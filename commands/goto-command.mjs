import {updateMap, roomsPath} from "../enviroment/world.mjs";
import {print} from "../lib/console/console.mjs";
import {Hero, changeHealth} from "../enviroment/hero/hero.mjs";
import {checkGameOutcome} from "../enviroment/game-outcome.js";

export function handleGotoCommand(args) {
    if (!args || args.length === 0) {
        print(`Kam chceš jít? (${Object.keys(roomsPath).join(", ")})`);
        return;
    }

    const roomName = args[0].trim().toLowerCase();

    if (roomName === Hero.location) {
        print("Už tu jsi.");
        return;
    }

    if (!roomsPath[roomName]) {
        print(`Místnost "${args[0]}" neexistuje. (${Object.keys(roomsPath).join(", ")})`);
        return;
    }

    Hero.location = roomName;
    updateMap();
    print(`Přešel jsi do: ${roomName}.`);

    const hazard = roomHazards[roomName];
    if (hazard && hazard.damage > 0) {
        changeHealth(-hazard.damage);
        print(hazard.message);
        checkGameOutcome();
    }
}

const roomHazards = Object.freeze({
    hall: {
        damage: 25,
        message: "Ve vstupní hale se uvolnil kus omítky a trefil tě! -25hp)"
    },
    tower: {
        damage: 35,
        message: "Ve věži tě bodl starý mechanický bodec! -35hp"
    }
});