//Reading a JSON file in Node.js using the fs module

const fs = require("fs");
const path = require("path");

fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }

  try {
    const jsonData = JSON.parse(data);
    console.log(jsonData);
  } catch (parseError) {
    console.error("Error parsing JSON:", parseError);
  }
});
