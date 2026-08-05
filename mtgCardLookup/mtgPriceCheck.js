import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });

do {
  const cardName = await rl.question("What card do you want to search? ");

  const url = `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(cardName)}`;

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
    const targetPrice = Number(
      await rl.question("What is your target price? "),
    );
    const currentPrice = Number(data.prices.usd);

    if (currentPrice <= targetPrice) {
      console.log(
        `Current price is ${currentPrice}, target price is ${targetPrice}. Perhaps its time to buy.`,
      );
    } else {
      console.log(
        `Current price is ${currentPrice}, target price is ${targetPrice}. Perhaps we should wait a little bit more.`,
      );
    }
  }
  const searchAgain = await rl.question("Search again? y/n ");

  if (searchAgain.toLowerCase() === "n") {
    break;
  }
} while (true);

rl.close();

//Ask question
//Search for data
//Read return data
//Ask question regarding target price
//Display current card price
//Check if price matches return if target price exists

//cardName = string
//targetPrice = number
//card = object
//card.price = number
//isBelowTarget = boolean
//answer = string
