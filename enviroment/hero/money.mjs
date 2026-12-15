import {Hero} from "./hero.mjs";

export function refreshHeroMoney() {
    const elem = document.querySelector("#money");
    if (elem) {
        elem.textContent = `${Hero.money}`;
    }
}
export function resetMoney() {
    Hero.money = 0;
}