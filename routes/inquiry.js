const express = require("express");
const createInquiry = require("../controllers/inquiry");

const route = express.Router();

route.post("/", createInquiry);

module.exports = route;
