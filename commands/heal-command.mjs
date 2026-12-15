import { print } from "../lib/console/console.mjs";
import { Hero, changeHealth } from "../enviroment/hero/hero.mjs";

export function handleHealCommand() {
    if (Hero.health >= Hero.maxHealth) {
        print("Už máš plné zdraví.");
        return;
    }
    const before = Hero.health;
    changeHealth(20);
    const gained = Hero.health - before;
    print(`Odpočinul sis a získal +${gained} zdraví.`);
}