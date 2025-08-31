const express = require("express");
const checkUser = require("../controllers/user");

const route = express.Router();

route.post("/", checkUser);

module.exports = route;
