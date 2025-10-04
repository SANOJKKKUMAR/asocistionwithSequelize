const express= require("express");
const route =express.Router();
const{createPost} =require("../controller/PostController")

route.post("/post", createPost);

module.exports = route;