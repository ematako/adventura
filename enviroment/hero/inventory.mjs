import {Hero} from "./hero.mjs";

export function refreshInventory() {
    const invItemCount = Hero.inventory.length
    for (const itemName of invItemCount ) {
        document.querySelector("#inventory").innerHTML(``); //pokazde pridat novou polozku <li id=itemName>itemName</li>
    }
}