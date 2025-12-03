// Part1: Core Modules
// // Q1
// const fs = require('fs');
// const filePath = "./big.txt";
// const stream = fs.createReadStream(filePath, {encoding: 'utf8',   highWaterMark: 1024 });
// stream.on('data', (chunk) => {
//   console.log("----- New Chunk -----");
//   console.log(chunk);
// });
// stream.on('end', () => {
//   console.log("Finished reading file.");
// });
// stream.on('error', (err) => {
//   console.error("Error reading file:", err);
// });





// // Q2
// const fs = require('fs');
// const sourceFile = "./source.txt";
// const destFile = "./dest.txt";
// const readable = fs.createReadStream(sourceFile, {encoding: "utf8"});
// const writable = fs.createWriteStream(destFile, {encoding: "utf8"});
// readable.on("data", (chunk) => {
//   writable.write(chunk);
// });
// readable.on("end", () => {
//   writable.end();
//   console.log("File copied using streams");
// });
// readable.on("error", (err) => {
//   console.error("Error reading file:", err);
// });
// writable.on("error", (err) => {
//   console.error("Error writing file:", err);
// });





// // Q3
// const fs = require('fs');
// const zlib = require('zlib');
// const { pipeline } = require('stream');
// const sourceFile = "./data.txt";
// const compressedFile = "./data.txt.gz";
// pipeline(
//   fs.createReadStream(sourceFile),   
//   zlib.createGzip(),                 
//   fs.createWriteStream(compressedFile), 
//   (err) => {
//     if (err) {
//       console.error("Pipeline failed:", err);
//     } else {
//       console.log("File compressed successfully!");
//     }
//   }
// );





// Part2: Simple CRUD Operations Using HTTP
// // Q1
// const http = require("http");
// const fs = require("fs");
// const path = require("path");
// const usersFile = path.join(__dirname, "users.json");
// function readUsers() {
//   try {
//     const data = fs.readFileSync(usersFile, "utf-8");
//     return JSON.parse(data);
//   } catch (err) {
//     return []; 
//   }
// }
// function writeUsers(users) {
//   fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
// }
// const server = http.createServer((req, res) => {
//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";
//     req.on("data", (chunk) => {
//       body += chunk;
//     });
//     req.on("end", () => {
//       const newUser = JSON.parse(body);
//       let users = readUsers();
//       const exists = users.some((user) => user.email === newUser.email);
//       if (exists) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Email already exists." }));
//         return;
//       }
//       users.push(newUser);
//       writeUsers(users);
//       res.writeHead(201, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//     return;
//   }
//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });
// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });




// Q2
// This is the same code as the first question, but I only made an update.
// const http = require("http");
// const fs = require("fs");
// const path = require("path");
// const usersFile = path.join(__dirname, "users.json");
// function readUsers() {
//   try {
//     const data = fs.readFileSync(usersFile, "utf-8");
//     return JSON.parse(data);
//   } catch (err) {
//     return []; 
//   }
// }
// function writeUsers(users) {
//   fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
// }
// const server = http.createServer((req, res) => {
//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";
//     req.on("data", (chunk) => {
//       body += chunk;
//     });
//     req.on("end", () => {
//       const newUser = JSON.parse(body);
//       let users = readUsers();
//       const exists = users.some((user) => user.email === newUser.email);
//       if (exists) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Email already exists." }));
//         return;
//       }
//       users.push(newUser);
//       writeUsers(users);
//       res.writeHead(201, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//     return;
//   }
//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });
// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });
