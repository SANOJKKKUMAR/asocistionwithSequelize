

const sequelize = require("../config/db");
const { DataTypes } = require("sequelize");

const Post = sequelize.define("Post", {
    postId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    postName: {
        type: DataTypes.STRING,
       
    },
    // userId: {   // ✅ foreign key
    //     type: DataTypes.INTEGER,
    //     allowNull: false,
    //     references: {
    //         model: 'Users',  // Users table name
    //         key: 'id'
    //     }
    // }

    userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: 'Users',
        key: 'id'
    }
}

});

module.exports = Post;
