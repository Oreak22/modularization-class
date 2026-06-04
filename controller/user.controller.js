const userModel = require("../models/user.model");

const getform = (req, res) => {
  res.render("form");
};

const register = async (req, res) => {
  try {
    const newStudent = new userModel(req.body);
    const result = await newStudent.save();
    res.render("viewone", { student: result });
  } catch (err) {
    console.log(err);
  }
};

const login = (req, res) => {
  res.send("now we can login");
};

const getuser = async (req, res) => {
  try {
    // using .find without a query will return all documents in the collection and will return an array of objects. with a query, it will return an array of objects that match the query.
    const students = await userModel.find();

    console.log(students);
    res.render("table", { students });
  } catch (err) {
    console.log(err);
  }
};

const getdeleteform = (req, res) => {
  res.render("deleteone");
};

const deleteone = async (req, res) => {
  console.log(req.body.email);
  try {
    const deletedata = await userModel.findOneAndDelete({
      email: req.body.email,
    });
    console.log(deletedata);
  } catch (err) {
    console.log(err);
  }
};
module.exports = { register, login, getform, getdeleteform, deleteone };
