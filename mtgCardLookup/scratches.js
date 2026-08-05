import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });

do {
  const movieName = rl.question("What Movie are you looking for?");

  const movie = await searchMovie(movieName);

  const data = await movie.json();

  console.log(`Heres your movie info ${data.name}`);

  const answer = await rl.question("Anymore searches needed? y/n ");

  if (answer == "n") {
    break;
  }
} while (true);

rl.close();

//1 importing the interface
//2 we need to repeat the question
//3 Close communication with terminal
//4 movie never returns anything
