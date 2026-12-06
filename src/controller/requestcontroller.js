const connectionModel = require("../Models/connectionModel");

// get all the pending connection request for logged in user
const pendingRequest = async (req, res) => {
  try {
    const loggedinUser = req.user;
    const findpendingRequest = await connectionModel
      .find({
        toUserId: loggedinUser._id,
        status: "interested",
      })
      .populate("fromUserId", "firstName lastName");
    if (!findpendingRequest) {
      return res
        .status(404)
        .send({ status: false, message: "No Pending Request found" });
    }
    return res.status(200).send({
      status: true,
      message: "Pending Request",
      data: findpendingRequest,
    });
  } catch (err) {
    return res.status(500).send({ status: false, message: err.message });
  }
};
const allConnection = async (req, res) => {
  const loggedinUser = req.user;
  const findAllConnectedUser = await connectionModel
    .find({
      $or: [
        { toUserId: loggedinUser._id, status: "accepted" },
        {
          fromUserId: loggedinUser._id,
          status: "accepted",
        },
      ],
    })
    .populate("fromUserId", "firstName lastName")
    .populate("toUserId", "firstName lastName");
  const data = findAllConnectedUser.map((row) => {
    if (row.fromUserId._id.toString() == loggedinUser._id.toString()) {
      return row.toUserId;
    }
    return row.fromUserId;
  });
  if (!findAllConnectedUser) {
    return res
      .status(404)
      .send({ status: false, message: "No connection found" });
  }
  return res.status(200).send({
    status: true,
    message: "connection Request",
    data: data,
  });
};
module.exports = { pendingRequest, allConnection}
