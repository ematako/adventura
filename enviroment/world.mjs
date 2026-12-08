import {print} from "../lib/console/console.mjs";
import {Hero} from "./hero/hero.mjs";

export const PlacesEnum = Object.freeze({
    Gate: 'gate',
    Hall: 'hall',
    Tower: 'tower'
});

export const roomsPath = Object.freeze({
    [PlacesEnum.Gate]: "./assets/rooms/gate.svg",
    [PlacesEnum.Hall]: "./assets/rooms/hall.svg",
    [PlacesEnum.Tower]: "./assets/rooms/tower.svg"
});

export function updateMap() {
    const mapContainer = document.querySelector('#room-map');
    const imagePath = roomsPath[Hero.location];

    if (imagePath === undefined) {
        mapContainer.innerHTML = `<img style="display: none">`
}
    else {
        mapContainer.innerHTML = `<img src="${imagePath}" alt="${Hero.location}">`;
    }
}

