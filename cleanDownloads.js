const fs = require("fs");
const path = require("path");
const os = require("os");

const downloadsFolder = path.join(os.homedir(), "OneDrive", "Documents", "My Games");

console.log("Scanning:", downloadsFolder);

const files = fs.readdirSync(downloadsFolder);

console.log("Files found:");
console.log(files[2]);