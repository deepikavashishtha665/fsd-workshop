const fs = require("fs").promises;

async function createfile(filename, data) {
  await fs.writeFile(filename, data);
  console.log("File created");
}

async function readfile(filename) {
  const data = await fs.readFile(filename, "utf-8");
  console.log(data);
}

async function updatefile(filename, data) {
  await fs.writeFile(filename, data);
  console.log("File updated");
}

async function deletefile(filename) {
  await fs.unlink(filename);
  console.log("File deleted");
}

async function main() {
  await createfile("demo.txt", "Hello World");
  await readfile("demo.txt");
  await updatefile("demo.txt", "Updated content");
  await readfile("demo.txt");
  await deletefile("demo.txt");
}

main().catch((error) => console.error(error));