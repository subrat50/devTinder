const { default: mongoose } = require("mongoose");
const connectionModel = require("../Models/connectionModel");
const userModel = require("../Models/userModel");

const sendconnection = async (req, res) => {
  try {
    const fromUserId = req.user._id;
    const toUserId = req.params.toUserId;
    const status = req.params.status;

    console.log("all", fromUserId, toUserId, status);

    const allowedstatus = ["interested", "ignored"];
    if (!allowedstatus.includes(status)) {
      return res.status(400).send({ status: false, message: "invalid status" });
    }
    if (!mongoose.Types.ObjectId.isValid(toUserId)) {
      return res
        .status(400)
        .send({ status: false, message: "ObjectId is not valid" });
    }
    const checkuserId = await userModel.findById({ _id: toUserId });
    if (!checkuserId) {
      return res.status(404).send({ status: false, message: "User not found" });
    }
    if (fromUserId.toString() === toUserId) {
      return res
        .status(400)
        .send({ status: false, message: "dont send request to yourself" });
    }
    const exsitingConnection = await connectionModel.findOne({
      $or: [
        {
          fromUserId,
          toUserId,
        },
        {
          fromUserId: toUserId,
          toUserId: fromUserId,
        },
      ],
    });
    if (exsitingConnection) {
      return res
        .status(400)
        .send({ status: false, message: "connection request already exsit" });
    }
    const sendRequest = await connectionModel.create({
      fromUserId,
      toUserId,
      status,
    });
    return res.status(200).send({
      status: true,
      message: "request send sucessfully",
      data: sendRequest,
    });
  } catch (err) {
    res.status(500).send({ status: false, message: err.message });
  }
};

const requsetreview = async (req, res) => {
  try {
    const loggedinUser = req.user;
    const requestId = req.params.requestId;
    const status = req.params.status;

    // validate the status
    // status should definatly be intrested
    // touserId should be the loggedin userId
    // check request id should be valid
  const allowedstatus = ["accepted", "rejected"];
    if (!allowedstatus.includes(status)) {
      return res
        .status(400)
        .send({ status: false, message: "Status not allowed" });
    }
    if (!mongoose.isValidObjectId(requestId)) {
      return res
        .status(404)
        .send({ status: false, message: "Not a valid requestId" });
    }
    console.log("allowedstatus",allowedstatus)
    const connectionRequest = await connectionModel.findOneAndUpdate({
      _id: requestId,
      toUserId: loggedinUser._id,
      status: "interested",
    },
  {
    $set:{
      status:status
    }
    
  },{
    new:true
  });
     console.log("connectionRequest",connectionRequest)
    if (!connectionRequest) {
      return res
        .status(404)
        .send({ status: false, message: "Request not found" });
    }
    // connectionRequest.status = status;
    // const data = await connectionRequest.save();
    return res
      .status(404)
      .send({ status: true, message: "All connection request " + status, data:connectionRequest });
  } catch (err) {
    res.status(500).send({ status: false, message: err.message })
  }
};
module.exports = { sendconnection, requsetreview };
