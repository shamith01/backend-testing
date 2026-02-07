const fs = require("fs");
const path = require("path");
const express = require("express");
const app = express();

const filePath = path.join(__dirname, "../data.json");

function readFile() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeFile(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports.getUsers = (req, res) => {
  try {
    const data = readFile();
    return res.json(data.users);
  } catch (error) {
    console.log(error);
  }
};

module.exports.addUsers = (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email is required" });
    }

    const data = readFile();

    const newUser = {
      id: data.users.length + 1,
      name,
      email,
      createAt: new Date().toISOString(),
    };

    data.users.push(newUser);
    writeFile(data);

    res.status(200).json(newUser);
  } catch (error) {
    console.log(error);
  }
};
