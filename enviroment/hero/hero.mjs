const maxHeroHealth = 100;
export const Hero = {
    maxHealth: maxHeroHealth,
    health: maxHeroHealth,
    location: 'gate',
    money: 0,
    inventory: []
};

export function refreshHeroHP() {
    document.querySelector("#health").textContent = Hero.health+"/"+Hero.maxHealth;
}


