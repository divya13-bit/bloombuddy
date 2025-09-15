const connectDB = require("../../../lib/mongoose");
const auth = require("../../../middleware/auth");
const User = require("../../../models/User");

module.exports = async function handler(req, res) {
  await connectDB();

  // wrap your handler logic in auth
  auth(req, res, async () => {
    try {
      const user = await User.findById(req.user.userId).select("-password");
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      return res.status(200).json({ user });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }
  });
};