const fs = require("fs");
const path = require("path");
const os = require("os");

const downloadsFolder = path.join(
  os.homedir(),
  "OneDrive",
  "Documents",
  "My Games",
);

console.log("Scanning:", downloadsFolder);

const files = fs.readdirSync(downloadsFolder);

console.log("Files found:");
console.log(files);

for (const name of files) {
  if (name.endsWith(".txt")) {
    console.log(`Text file: ${name}`);
  } else if (name.endsWith(".png") || name.endsWith(".jpg")) {
    console.log(`Image: ${name}`);
  } else {
    console.log(`Other: ${name}`);
  }
}

const home = os.homedir();

const imagesFolder = path.join(home,"Images");

const exists = (fs.existsSync(imagesFolder));

if(!exists){

    fs.mkdirSync(imageFolder);

}