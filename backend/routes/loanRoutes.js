const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const verifyToken = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');

router.post("/apply", verifyToken, loanController.applyLoan);
router.get("/", verifyToken, checkRole("admin"), loanController.getAllLoans);
router.get("/:userId", verifyToken, loanController.getUserLoans);
router.put("/approve/:id", verifyToken, checkRole("admin"), loanController.approveLoan);
router.put("/reject/:id", verifyToken, checkRole("admin"), loanController.rejectLoan);

module.exports = router;
