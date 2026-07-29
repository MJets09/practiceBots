const fs = require("fs");
const path = require("path");
const os = require("os");

const home = os.homedir();

console.log(`Home starting point is at ${home}`);

const downloadsFolder = path.join(home, "Downloads");
const documentsFolder = path.join(home, "Documents")

const exists = (fs.existsSync(documentsFolder));

if(!exists) {

    fs.mkdir(documentsFolder);

}


const files = fs.readdirSync(downloadsFolder);

for(const file of files){

    if(file.endsWith(".txt")|| file.endsWith(".pdf")|| file.endsWith(".docx")){


        const filePath = path.join(downloadsFolder, file);
        const destinationPath = path.join(documentsFolder, file);

        fs.rename(filePath, destinationPath)

    }

}
