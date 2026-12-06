const  mongoose  = require("mongoose");
const connectdb = async () => {
  await mongoose.connect(
    "mongodb+srv://subrats0005_db_user:TTsyLsucRFTijsn1@namstenode.w34iphn.mongodb.net/devTinder",
  );
};
module.exports=connectdb