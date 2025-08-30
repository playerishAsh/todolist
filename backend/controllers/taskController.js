const Task = require("../models/Task");

// diifernt type of task operations

//conection between user and task
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user });   
  res.json(tasks);
};
///rest all task details
exports.createTask = async (req, res) => {
  const task = new Task({ title: req.body.title, user: req.user });
  await task.save();
  res.json(task);
};


exports.updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.json({ msg: "Task deleted" });
};
