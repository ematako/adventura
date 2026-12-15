import {Hero} from "./hero.mjs";

export function refreshInventory() {
    const inventoryList = document.querySelector("#inventory");
    if (!inventoryList) return;

    if (!Array.isArray(Hero.inventory) || Hero.inventory.length === 0) {
        inventoryList.innerHTML = `<li class="placeholder">Nothing yet</li>`;
        return;
    }

    inventoryList.innerHTML = Hero.inventory
        .map(itemName => `<li data-item="${itemName}">${itemName}</li>`)
        .join("");
}