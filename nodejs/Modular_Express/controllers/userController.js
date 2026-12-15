function getHome(req, res) {
  res.send("Welcome to Home Page");
}

function getAbout(req, res) {
  res.send("About Page");
}

function getContact(req, res) {
  res.send("Contact Page");
}

module.exports = {
  getHome,
  getAbout,
  getContact,
};
