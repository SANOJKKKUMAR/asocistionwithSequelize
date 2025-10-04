const User = require("../model/user");
exports.createUser = async (req, res) => {
   try {
     const { name, email } = req.body;
     const user = await User.create({ name, email }); // ✅ await
     res.send(user);
   } catch (error) {
     res.status(500).json({ error: error.message });
   }
};



