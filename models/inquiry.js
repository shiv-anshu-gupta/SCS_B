const mongoose = require("mongoose");

const inquirySchema = mongoose.Schema(
  {
    userType: String,
    enrolledCourse: String,
    interestedCourse: String,
    track: String,
    meetingSlot: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const inquiry = mongoose.model("inquiry", inquirySchema);

module.exports = inquiry;
