const mongoose = require("mongoose");
const validator = require("validator");
var jwt = require("jsonwebtoken");
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 50,
    },
    lastName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 50,
    },
    age: {
      type: Number,
      min: 18,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Email is not vaild");
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error("Enter a strong password");
        }
      },
    },
    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Gender data is not valid");
        }
      },
    },
    photourl: {
      type: String,
      default:
        "https://img.magnific.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80",
      validate(value) {
        if (
          !validator.isURL(value, {
            protocols: ["http", "https"],
            require_protocol: true,
            require_valid_protocol: true,
            require_tld: true,
          })
        ) {
          throw new Error("Invalid photo url" + value);
        }
      },
    },
    about: {
      type: String,
      default: "I AM A USER",
    },
    skills: {
      type: [String],
      validate: {
        validator: (value) => value.length <= 5,
        message: "Maximum 5 skills are allowed",
      },
    },
  },
  { timestamps: true },
);

userSchema.methods.getJwt = async function () {
  const user = this;
  const token = await jwt.sign({ _id: user._id }, "Node#37878", {
    expiresIn: "7d",
  });
  return token;
};

module.exports = mongoose.model("User", userSchema);
