const Loan = require("../models/Loan");

exports.applyLoan = async (req, res) => {
  try {
    const { amount, purpose, income, tenure } = req.body;

    const loan = new Loan({
      userId: req.user.id,   
      amount,
      purpose,
      income,
      tenure
    });

    await loan.save();

    res.json("Loan request submitted");
  } catch (err) {
    console.log(err);
    res.status(500).json("Error applying loan");
  }
};

//get loan(customer)
exports.getUserLoans = async (req, res) => {
  try {
    const loans = await Loan.find({ userId: req.params.userId });
    res.status(200).json(loans);
  } catch (err) {
    res.status(500).json(err.message);
  }
};
// Get all loans (admin)
exports.getAllLoans = async (req, res) => {
  const loans = await Loan.find().populate("userId", "name email");
  res.json(loans);
};

// Approve loan
exports.approveLoan = async (req, res) => {
  await Loan.findByIdAndUpdate(req.params.id, { status: "approved" });
  res.json("Loan approved");
};

//reject loans

exports.rejectLoan = async (req, res) => {
  await Loan.findByIdAndUpdate(req.params.id, { status: "rejected" });
  res.json("Loan rejected");
};