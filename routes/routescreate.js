const express = require("express");
const route = express.Router();
const {createUser} = require("../controller/UserController");


route.post("/",createUser);

module.exports = route;