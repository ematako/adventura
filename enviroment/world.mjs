import {print} from "../lib/console/console.mjs";
import {Hero} from "./hero/hero.mjs";

export const PlacesEnum = Object.freeze({
    Gate: 'gate',
    Bridge: 'tower',
    Tower: 'tower'
});

export const rooms = Object.freeze({
    [PlacesEnum.Gate]: "./assets/rooms/gate.svg",
    [PlacesEnum.Bridge]: "./assets/rooms/bridge.svg",
    [PlacesEnum.Tower]: "./assets/rooms/tower.svg"
});

export function updateMap() {
    const mapContainer = document.querySelector('#room-map');
    const imagePath = rooms[Hero.location];

    if (imagePath) {
        mapContainer.innerHTML = `<img src="${imagePath}" alt="${Hero.location}">`;
    } else {
        mapContainer.innerHTML = `<span class="placeholder">No map yet</span>`;
    }
}
