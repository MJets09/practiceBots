import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });

let continueSearch = true;

do {
  const cardName = await rl.question(
    "What card do you want to search? "
  );

  const url =
    `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(cardName)}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "Meng-MTG-Card-Lookup/1.0",
      Accept: "application/json",
    },
  });

  const data = await response.json();

  console.log(data);

  if (!response.ok) {
    console.log(`Request failed: ${data.details}`);
  } else {
    console.log(`
=========================
${data.name} found.

Card Name: ${data.name}
Mana Cost: ${data.mana_cost}
Card Type: ${data.type_line}
Set: ${data.set_name}
Rarity: ${data.rarity}
=========================
`);
  }

  const answer = await rl.question("Search again? (y/n): ");

  if (answer.toLowerCase() === "n") {
    continueSearch = false;
  }
} while (continueSearch);

rl.close();

console.log("Goodbye!");

//Ask question
//Search for data
//Read return data
//Ask question regarding target price
//Display current card price
//Check if price matches return if target price exists

//cardName = string
//targetPrice = number
//card = string
//card.price = number
//isBelowTarget = boolean
//answer = boolean

