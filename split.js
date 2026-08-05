const fs = require("fs");
const path = require("path");

const inputFile = "claude-output.txt";
const text = fs.readFileSync(inputFile, "utf8");

const regex = /FILE:\s*(.+?)\n```[a-zA-Z]*\n([\s\S]*?)```/g;

let match;
let count = 0;

while ((match = regex.exec(text)) !== null) {

  const filePath = match[1]
    .trim()
    .replace(/\*/g, "")
    .replace(/`/g, "");

  const code = match[2];

  const fullPath = path.join(process.cwd(), filePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, code);

  console.log("Created:", filePath);

  count++;
}

console.log(`\n${count} files generated successfully.`);