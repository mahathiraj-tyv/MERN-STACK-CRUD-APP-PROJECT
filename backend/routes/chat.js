const express = require("express");
const router = express.Router();
const axios = require("axios");
const verifyToken = require("../middleware/authMiddleware");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

router.post("/", verifyToken, async (req, res) => {
  const { message } = req.body;
  const lowerMsg = message.toLowerCase();

  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ reply: "User not found." });
    }

    if (user.approved === false) {
      return res.json({ reply: "Your account is pending admin approval." });
    }

    // Instant answers
    if (lowerMsg.includes("minimum deposit")) {
      return res.json({
        reply: "Minimum deposit is ₹0 to ₹1,000 depending on account type.",
      });
    }

    if (lowerMsg.includes("deposit")) {
      return res.json({
        reply:
          "You can deposit money via UPI, bank transfer, or by adding funds from another account.",
      });
    }

    if (lowerMsg.includes("balance")) {
      return res.json({
        reply: `Your current balance is ₹${user.balance || 0}`,
      });
    }

    if (lowerMsg.includes("transaction")) {
      // Fetch last 3 transactions for the logged-in user
      const tx = await Transaction.find({ userId: userId })
        .sort({ date: -1 }) // most recent first
        .limit(3);

      if (!tx || tx.length === 0) {
        return res.json({ reply: "You have no transactions yet." });
      }

      // Format for chat
      const formatted = tx
        .map((t) => {
          const type = t.type || "unknown";
          const amount = t.amount != null ? t.amount : "N/A";
          const date = t.date
            ? new Date(t.date).toLocaleDateString("en-IN")
            : "";
          return `${type} ₹${amount} (${date})`;
        })
        .join(", ");

      return res.json({ reply: `Recent transactions: ${formatted}` });
    }

    if (lowerMsg.includes("spent")) {
      const spent = user.transactions
        .filter((t) => t.type === "debit")
        .reduce((sum, t) => sum + t.amount, 0);
      return res.json({ reply: `You have spent ₹${spent} recently.` });
    }

    // AI fallback
    const systemPrompt = `
You are a banking assistant for NeoBank (India).

Rules:
- Always use ₹
- Keep answers under 2 lines
- Only answer banking-related queries
`;

    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3",
      prompt: `${systemPrompt}\nUser: ${message}\nAssistant:`,
      options: {
        num_predict: 25,
        temperature: 0.2,
        top_p: 0.8,
        stop: ["User:", "Assistant:"],
      },
      stream: false,
    });

    let reply = response.data.response.replace(/\$/g, "₹");

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
});

module.exports = router;
