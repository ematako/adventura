import {updateMap, roomsPath} from "../enviroment/world.mjs";
import {print} from "../lib/console/console.mjs";
import {Hero} from "../enviroment/hero/hero.mjs";

export function handleGotoCommand(args) {
    const room = args[0];
    const roomName = room.trim().toLowerCase();
    //print(roomName) debug
    if (roomName === Hero.location) {
        print("už tu jseš");
        return;
    }
    if (roomsPath[roomName]) {
        Hero.location = roomName;
        updateMap();
        print(`Přešel si do ${roomName}.`);
    } else {
        print(`Místnost: "${room}" neexistuje. (${Object.keys(roomsPath).join(", ")})`);
    }
}