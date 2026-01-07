let response = require("../services/register.service");
let registerUser = (req, res) => {
  res.json(response());
};  
module.exports = registerUser;