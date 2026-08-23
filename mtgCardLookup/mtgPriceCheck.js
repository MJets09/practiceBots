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


// const isCheap = (card) => {

//   return card.price >= 10;

// };

// const buyThese = cards.filter(isCheap);

// console.log(buyThese);

const games = [
  {
    name: "Final Fantasy VII Rebirth",
    score: 92,
  },
  {
    name: "Pokemon Scarlet",
    score: 72,
  },
  {
    name: "Elden Ring",
    score: 96,
  },
  {
    name: "Dynasty Warriors",
    score: 65,
  },
];

const isHighlyRated = (game) => {

  return game.score >= 90;

}

const mustPlay = games.filter(isHighlyRated);

console.log(mustPlay);

const players = [
  {
    name: "Steph",
    points: 31,
  },
  {
    name: "LeBron",
    points: 24,
  },
  {
    name: "Ant",
    points: 35,
  },
  {
    name: "Jokic",
    points: 27,
  },
];

const scoreThirty = (player) => {

  return player.points >= 30;

}

const topScorers = players.filter(scoreThirty);

console.log(topScorers)

const myCards = [
  { name: "Lightning Bolt", price: 1.25 },
  { name: "Sol Ring", price: 1.5 },
  { name: "Rhystic Study", price: 42 },
];

const getPrice = (card) => {

  return card.price;

}

const doublePoints = (player) => {

  return {name: player.name, points: player.points * 2}

}

const boostedPlayers = players.map(doublePoints);


const products = [
  { name: "Keyboard", price: 80 },
  { name: "Mouse", price: 40 },
  { name: "Monitor", price: 300 },
];

const applyDiscount = (product) => {

  const discount = product.price * .25;

  return {name: product.name, price: product.price - discount}

}

const salePrices = products.map(applyDiscount);

console.log(salePrices);