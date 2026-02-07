const express = require("express");
const { getUsers, addUsers } = require("../controller/controller");
const router = express.Router();

router.get("/users", getUsers);
router.post("/adduser", addUsers);

module.exports = router;
