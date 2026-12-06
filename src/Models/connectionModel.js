const { default: mongoose } = require("mongoose");

const connectionModel = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    toUserId: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User",
    },
    status: {
      type: String,
      enum: {
        values: ["interested", "ignored", "accepted", "rejected"],
        message:"{VALUE} is not Valid"
      },
      required: true,
    },
  },
  { timestamps: true },
);
connectionModel.index({fromUserId:1,toUserId:1})
module.exports = mongoose.model("Connection", connectionModel);
