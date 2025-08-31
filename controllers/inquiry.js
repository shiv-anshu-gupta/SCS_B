const Inquiry = require("../models/inquiry");

const createInquiry = async (req, res) => {
  try {
    const {
      userType,
      enrolledCourse,
      interestedCourse,
      track,
      meetingSlot,
      userId,
    } = req.body;

    const newInquiry = new Inquiry({
      userType: userType,
      enrolledCourse: enrolledCourse,
      interestedCourse: interestedCourse,
      track: track,
      meetingSlot: meetingSlot,
      userId: userId,
    });
    const inquiry = await newInquiry.save();
    if (inquiry) {
      return res.status(201).json({ message: "meeting scheduled" });
    }
  } catch (err) {
    return res.status(500).json({ message: "internal server error" });
  }
};

module.exports = createInquiry;
