const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();
app.use(express.json());

// 1️⃣ Database connection
const sequelize = new Sequelize("test1db", "root", "Sanoj@500r7", {
  host: "localhost",
  dialect: "mysql",
});



// 2️⃣ Define User model
const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// 3️⃣ Define Post model
const Post = sequelize.define("Post", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// 4️⃣ Associations (One-to-Many)
User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

// 5️⃣ Sync database
sequelize
  .sync({ force: true }) // 👈 for testing, drop and recreate tables
  .then(() => {
    console.log("Database & tables created!");
  })
  .catch((err) => console.log("Error:", err));

/* ==============================
   Controllers (Routes)
================================*/

// ➡️ Create a User
app.post("/user", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ➡️ Create a Post for a User
app.post("/post", async (req, res) => {
  try {
    const { userId, title } = req.body;
    const post = await Post.create({ userId, title });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ➡️ Get all Users with their Posts
app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll({
      include: Post, // 👈 This will fetch user + related posts
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ➡️ Get all Posts with their User
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: User, // 👈 Each post will show its user
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
