const User = require("../models/user");

const checkUser = async (req, res) => {
  try {
    const { name, email, mobile, address } = req.body;

    const userExists = await User.findOne({
      $or: [{ email: email }, { mobile: mobile }],
    });

    if (userExists) {
      return res.status(200).json({ userId: userExists._id });
    }

    const newUser = new User({
      name: name,
      email: email,
      mobile: mobile,
      address: address,
    });
    const user = await newUser.save();
    return res.status(201).json({ userId: user._id });
  } catch (err) {
    return res.status(500).json({ message: "internal server error" });
  }
};

module.exports = checkUser;
