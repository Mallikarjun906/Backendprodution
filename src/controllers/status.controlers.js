let response = () => {
  return { msg: "cat is an animal" };
};

let serverStatus = (req, res) => {
  res.json({ msg: "server is running" });
};

module.exports = { response, serverStatus };