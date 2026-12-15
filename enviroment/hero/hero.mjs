const maxHeroHealth = 100;
export const Hero = {
    maxHealth: maxHeroHealth,
    health: maxHeroHealth,
    location: 'gate',
    money: 0,
    inventory: []
};

export function refreshHeroHP() {
    const elem = document.querySelector("#health");
    if (elem) {
        elem.textContent = `${Hero.health}/${Hero.maxHealth}`;
    }
}

export function changeHealth(delta) {
    Hero.health = Math.max(0, Math.min(Hero.maxHealth, Hero.health + delta));
    refreshHeroHP();
    return Hero.health;
}

export function resetHero() {
    Hero.health = Hero.maxHealth;
    Hero.location = "gate";
    Hero.money = 0;
    Hero.inventory = [];
    refreshHeroHP();
}


