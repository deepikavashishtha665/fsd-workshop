const fs = require("fs");

function createfile(filename, data) {
  fs.writeFileSync(filename, data);
  console.log("File created");
}

function readfile(filename) {
  const data = fs.readFileSync(filename, "utf-8");
  console.log(data);
}

function updatefile(filename, data) {
  fs.writeFileSync(filename, data);
  console.log("File updated");
}

function deletefile(filename) {
  fs.unlinkSync(filename);
  console.log("File deleted");
}

// Example
createfile("demo.txt", "Hello World");
readfile("demo.txt");
updatefile("demo.txt", "Updated content");
readfile("demo.txt");
deletefile("demo.txt");