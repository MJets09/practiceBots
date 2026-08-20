import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });

const getCard = async () => {
  const cardName = await rl.question("What card do you want to search? ");

  const url = `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(cardName)}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "Meng-MTG-Card-Lookup/1.0",
      Accept: "application/json",
    },
  });

  const searchedCard = await response.json();

  if (!response.ok) {
    console.log(`${searchedCard.details} not found.`);
    return null;
  }

  console.log(`${searchedCard.name} found.`);

  return searchedCard;
};

const card = await getCard();

if (card !== null) {
  const currentPrice = Number(card.prices.usd);

  const targetPrice = Number(await rl.question("What's your target price? "));

  if (currentPrice <= targetPrice) {
    console.log(
      `Now is a good time to buy, current market price is ${currentPrice}, you're asking for ${targetPrice}`,
    );
  } else {
    console.log(
      `Now is not good time to buy, current market price is ${currentPrice}, you're asking for ${targetPrice}`,
    );
  }
} else {
  console.log("Card was not found.");
}

rl.close();

const cards = [
  {
    name: "Lightning Bolt",
    price: 1.25,
  },
  {
    name: "Sol Ring",
    price: 1.5,
  },
  {
    name: "Rhystic Study",
    price: 42.0,
  },
];

const buyStack = [];

for (const myCard of cards) {
  if (myCard.price <= 10) {
    buyStack.push(myCard);
  }
}
