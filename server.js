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
//   res.setHeader("Content-Type", "application/json");
//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";
//     req.on("data", (chunk) => {
//       body += chunk;
//     });
//     req.on("end", () => {
//       let newUser;
//       try {
//         newUser = JSON.parse(body);
//       } catch (e) {
//         res.writeHead(400);
//         return res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }
//       const { name, age, email } = newUser;
//       if (!name || !age || !email) {
//         res.writeHead(400);
//         return res.end(JSON.stringify({ message: "All fields required" }));
//       }
//       let users = readUsers();
//       if (users.some(user => user.email === email)) {
//         res.writeHead(200);
//         return res.end(JSON.stringify({ message: "Email already exists." }));
//       }
//       const newId = users.length === 0 ? 1 : Math.max(...users.map(u => u.id)) + 1;
//       users.push({ id: newId, name, age, email });
//       writeUsers(users);
//       res.writeHead(201);
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//   } else if (req.method === "PATCH" && req.url.startsWith("/user/")) {
//     const id = parseInt(req.url.split("/")[2]); // /user/5 → id = 5
//     if (isNaN(id)) {
//       res.writeHead(400);
//       return res.end(JSON.stringify({ message: "Invalid ID" }));
//     }
//     let body = "";
//     req.on("data", (chunk) => {
//       body += chunk;
//     });
//     req.on("end", () => {
//       let updateData;
//       try {
//         updateData = JSON.parse(body);
//       } catch (e) {
//         res.writeHead(400);
//         return res.end(JSON.stringify({ message: "Invalid JSON" }));
//       }
//       let users = readUsers();
//       const userIndex = users.findIndex(user => user.id === id);
//       if (userIndex === -1) {
//         res.writeHead(200);
//         return res.end(JSON.stringify({ message: "User ID not found." }));
//       }
//       if (updateData.age !== undefined) {
//         users[userIndex].age = updateData.age;
//       }
//       writeUsers(users);
//       res.writeHead(200);
//       res.end(JSON.stringify({ message: "User age updated successfully." }));
//     });
//   } else {
//     res.writeHead(404);
//     res.end(JSON.stringify({ message: "Route not found" }));
//   }
// });
// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
//   console.log("Try:");
//   console.log("POST   /user");
//   console.log("PATCH  /user/1");
// });





// // Q3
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
//       let newUser;
//       try {
//         newUser = JSON.parse(body);
//       } catch (e) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid JSON format" }));
//       }
//       const { name, age, email } = newUser;
//       if (!name || !age || !email) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "All fields are required" }));
//       }
//       let users = readUsers();
//       const exists = users.some((user) => user.email === email);
//       if (exists) {
//         res.writeHead(200, { "Content-Type": "application/json" });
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





// Q4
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
//       let newUser;
//       try {
//         newUser = JSON.parse(body);
//       } catch (e) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "Invalid JSON format" }));
//       }
//       const { name, age, email } = newUser;
//       if (!name || !age || !email) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "All fields are required" }));
//       }
//       let users = readUsers();
//       const exists = users.some((user) => user.email === email);
//       if (exists) {
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Email already exists." }));
//         return;
//       }
//       const newId = users.length === 0 ? 1 : users[users.length - 1].id + 1;
//       newUser.id = newId;
//       users.push(newUser);
//       writeUsers(users);
//       res.writeHead(201, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     }); 
//     return;
//   }
//   if (req.method === "GET" && req.url === "/user") {
//     const users = readUsers(); 
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify(users));
//     return;
//   }
//   res.writeHead(404, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "Route not found" }));
// });
// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
//   console.log("\nEndpoints:");
//   console.log("POST /user - Add a new user");
//   console.log("GET  /user - Get all users");
// });





// Q5
const http = require("http");
const fs = require("fs");
const path = require("path");
const usersFile = path.join(__dirname, "users.json");
function readUsers() {
  try {
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}
function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}
const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/user") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      let newUser;
      try {
        newUser = JSON.parse(body);
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Invalid JSON format" }));
      }
      const { name, age, email } = newUser;
      if (!name || !age || !email) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "All fields are required" }));
      }
      let users = readUsers();
      const exists = users.some((user) => user.email === email);
      if (exists) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Email already exists." }));
        return;
      }
      const newId = users.length === 0 ? 1 : users[users.length - 1].id + 1;
      newUser.id = newId;
      users.push(newUser);
      writeUsers(users);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User added successfully." }));
    });
    return;
  }
  if (req.method === "GET" && req.url === "/user") {
    const users = readUsers();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
    return;
  }
  if (req.method === "GET" && req.url.startsWith("/user/")) {
    const id = parseInt(req.url.split("/")[2]);
    if (isNaN(id)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "Invalid user ID" }));
    }
    const users = readUsers();
    const user = users.find(u => u.id === id);
    if (!user) {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found." }));
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(user));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
});
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  console.log("\nEndpoints:");
  console.log("POST /user - Add a new user");
  console.log("GET  /user - Get all users");
  console.log("GET  /user/:id - Get user by ID");
  console.log("\nExamples:");
  console.log("GET http://localhost:3000/user/1");
  console.log("GET http://localhost:3000/user/99");
});