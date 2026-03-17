const Case = require("../models/case");

exports.getCases = async (req, res) => {
  const cases = await Case.find();
  res.json(cases);
};

exports.createCase = async (req, res) => {
  const newCase = new Case(req.body);
  await newCase.save();
  res.json(newCase);
};

exports.updateCase = async (req, res) => {
  const updatedCase = await Case.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedCase);
};

exports.deleteCase = async (req, res) => {
  await Case.findByIdAndDelete(req.params.id);
  res.json({ message: "Case deleted" });
};