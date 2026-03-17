const mongoose = require("mongoose");

const CaseSchema = new mongoose.Schema({
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer"
  },
  assigned_to: String,
  priority: String,
  status: {
    type: String,
    default: "Open"
  },
  description: String,
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Case", CaseSchema);