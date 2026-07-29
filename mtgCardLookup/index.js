const cardName = "Fire Lord Zuko";

const url = `https://api.scryfall.com/cards/named?exact=${cardName}`;

const response = await fetch(url, {
  headers: {
    "User-Agent": "Meng-MTG-Card-Lookup/1.0",
    Accept: "application/json",
  },
});


const data = await response.json();

if (!response.ok) {
  console.log(`Request failed: ${data.details}`);
} else {
  console.log(`${cardName} found.`);
}

console.log(data.name);
console.log(`${cardName} CMC is: ${data.cmc}`)
console.log(`${cardName} Colors are: ${data.mana_cost}`);
console.log(data.flavor_text);