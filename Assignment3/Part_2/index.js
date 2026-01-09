/*============= Assignment 3 =============*/
/*============= Part2: Simple CRUD Operations Using HTTP =============*/

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = 3000;
const filePath = path.join(__dirname, "users.json");

function parseData() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  const { method } = req;
  const urlParsed = url.parse(req.url).pathname;

  // 1. Add User
  if (method === "POST" && urlParsed === "/add-user") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      const { name, age, email } = JSON.parse(data);
      try {
        const users = parseData();
        const userExists = users.some((user) => user.email == email);
        if (userExists) {
          res.statusCode = 400;
          res.end("User with this email already exists");
          return;
        }
        const newUser = { id: users.length + 1, name, age, email };
        users.push(newUser);
        writeData(users);

        res.statusCode = 200;
        res.statusMessage = "successfully";
        res.setHeader("Content-Type", "application/json");
        res.write(data);
        res.end();
      } catch (err) {
        res.statusCode = 500;
        res.end("Internal Server Error");
      }
    });

    // 2. Update User
  } else if (method == "PATCH" && urlParsed == "/update-user") {
    let data = "";

    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      try {
        const updates = JSON.parse(data);
        let users = parseData();

        const index = users.findIndex((user) => user.id == updates.id);
        if (index == -1) {
          res.statusCode = 404;
          return res.end("User not found");
        }

        users[index].name = updates.name || users[index].name;
        users[index].age = updates.age || users[index].age;
        users[index].email = updates.email || users[index].email;
        writeData(users);

        res.statusCode = 200;
        res.statusMessage = "successfully";
        res.end("User updated successfully");
      } catch (error) {
        res.statusCode = 400;
        res.end("Invalid JSON received");
      }
    });
    // 3. Delete User
  } else if (method == "DELETE" && urlParsed == "/delete-user") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      const { id } = JSON.parse(data);
      try {
        let users = parseData();
        const index = users.findIndex((user) => user.id === id);
        if (index == -1) {
          res.statusCode = 404;
          return res.end("User not found");
        }
        users.splice(index, 1);
        writeData(users);

        res.statusCode = 200;
        res.statusMessage = "successfully";
        res.end("User deleted");
      } catch (err) {
        res.statusCode = 500;
        res.end("Error deleting user");
      }
    });

    // 4. Get All Users
  } else if (method == "GET" && urlParsed == "/get-all-users") {
    try {
      const users = parseData();
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(users));
    } catch (err) {
      res.statusCode = 500;
      res.end("Error reading users");
    }
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

/*=======================================*/
