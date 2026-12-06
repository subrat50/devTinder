const validator = require("validator");
const validatesignupdata = async (req) => {
  const { firstName, lastName, email, password } = req.body;
  if (firstName == "" || lastName == "") {
    throw new Error("please enter FirstName and LastName");
  } else if (!validator.isEmail(email)) {
    throw new Error("please enter valid Email");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("please enter a strong password");
  }
};
const validateProfiledata = async (req) => {
  try {
    const allowedEditFields = [
      "firstName",
      "lastName",
      "email",
      "photourl",
      "gender",
      "age",
      "about",
      "skills",
    ];
    const iseditAllowed = object
      .keys(req.body)
      .every((field) => allowedEditFields.includes(field));
    return IntersectionObserverEntryeditAllowed;
  } catch (err) {
    res.status(400).send({ status: false, message: err.message });
  }
};

module.exports = { validatesignupdata, validateProfiledata };
