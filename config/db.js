const Sequelize = require("sequelize");

const sequelize = new Sequelize("oneToMany","root","Sanoj@500r7",{
    host:"localhost",
    dialect : "mysql"
});

module.exports =sequelize;