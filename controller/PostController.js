const Post = require("../model/Post");

exports.createPost = async (req, res) => {
   try {
      const { postName, userId } = req.body;   // ✅ दोनों values body से लो
      const post = await Post.create({ postName, userId }); // ✅ दोनों पास करो
      res.send(post);
   } catch (error) {
      console.error(error); // error console में दिखाओ
      res.status(500).json({ message: error.message });
   }
};
