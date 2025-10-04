const sequelize = require("../config/db");
const Datatypes = require("sequelize");


const User = sequelize.define("User",{
    id:{type : Datatypes.INTEGER, autoIncrement: true ,primaryKey : true},
    Name :{type :Datatypes.STRING , allowNull : false},
    Email :{type :Datatypes.STRING },

});
module.exports = User;