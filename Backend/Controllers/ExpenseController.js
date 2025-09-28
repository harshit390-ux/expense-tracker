const UserModel = require("../Models/User");

const addTransaction = async (req, res) => {
    const { _id } = req.user;
    // console.log(_id, req.body) // Remove or comment out console logs for production

    // Extract text, amount, and date from req.body
    const { text, amount, date } = req.body;

    // Basic validation to ensure all required fields are present
    if (!text || !amount || !date) {
        return res.status(400).json({
            message: "Text, amount, and date are required to add an expense.",
            success: false
        });
    }

    try {
        const userData = await UserModel.findByIdAndUpdate(
            _id,
            { $push: { expenses: { text, amount, date } } }, // Push the new expense object with date
            { new: true }
        );

        if (!userData) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        res.status(200)
            .json({
                message: "Expense added successfully",
                success: true,
                data: userData?.expenses
            });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
};

const getAllTransactions = async (req, res) => {
    const { _id } = req.user;
    // console.log(_id, req.body) // Remove or comment out console logs for production
    try {
        const userData = await UserModel.findById(_id).select('expenses');

        if (!userData) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        res.status(200)
            .json({
                message: "Fetched Expenses successfully",
                success: true,
                data: userData?.expenses
            });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
};

const deleteTransaction = async (req, res) => {
    const { _id } = req.user;
    const expenseId = req.params.expenseId;
    try {
        const userData = await UserModel.findByIdAndUpdate(
            _id,
            { $pull: { expenses: { _id: expenseId } } },
            { new: true }
        );

        if (!userData) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        res.status(200)
            .json({
                message: "Expense Deleted successfully",
                success: true,
                data: userData?.expenses
            });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
};

module.exports = {
    addTransaction,
    getAllTransactions,
    deleteTransaction
};