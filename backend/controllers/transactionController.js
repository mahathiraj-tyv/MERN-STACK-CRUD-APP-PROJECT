const Transaction = require("../models/Transaction");
const User = require("../models/User");

// Deposit
exports.deposit = async (req, res) => {
  try {
    let { amount } = req.body;
    amount = Number(amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid amount" });
    }

    const user = await User.findById(req.user.id);

    user.balance += amount;
    await user.save();

    // SAVE TRANSACTION
    await Transaction.create({
      userId: req.user.id,
      type: "deposit",
      amount
    });

    res.json({ msg: "Deposit successful", balance: user.balance });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Withdraw
exports.withdraw = async (req, res) => {
  try {
    let { amount } = req.body;
    amount = Number(amount);

    const user = await User.findById(req.user.id);

    if (user.balance < amount) {
      return res.status(400).json({ msg: "Insufficient balance" });
    }

    user.balance -= amount;
    await user.save();

    // SAVE TRANSACTION
    await Transaction.create({
      userId: req.user.id,
      type: "withdraw",
      amount
    });

    res.json({ msg: "Withdraw successful", balance: user.balance });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Get Transactions
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id
    }).sort({ date: -1 });

    res.json(transactions);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Error fetching transactions" });
  }
};