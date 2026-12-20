const fs = require("node:fs");
const path = require("node:path");

const folderPath = path.join(__dirname, "test");
const files = fs.readdirSync(folderPath);

const categories = {
  ".jpg": "Images",
  ".png": "Images",
  ".pdf": "Documents",
  ".txt": "Documents",
  ".zip": "Archives",
  ".docx": "Documents",
};

for (const file of files) {
  const extension = path.extname(file);
  const category = categories[extension] ?? "Other";

  const sourcePath = path.join(folderPath, file);
  const destinationPath = path.join(folderPath, category, file);

  console.log(sourcePath);
  console.log(destinationPath);
}
