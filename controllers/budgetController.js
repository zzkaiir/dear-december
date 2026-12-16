
const Budget = require('../models/Budget');
const Gift = require('../models/Gift');

// Get budget and calculate gift expenses
const getBudget = async (req, res) => {
    try {
        let budget = await Budget.findOne();

        if (!budget) {
            budget = await Budget.create({ total: 0 });
        }

        const result = await Gift.aggregate([
            {
                $group: {
                    _id: null,
                    totalExpenses: { $sum: '$price' }
                }
            }
        ]);

        const totalExpenses = result.length > 0
            ? result[0].totalExpenses
            : 0;

        const remaining = budget.total - totalExpenses;

        const percentage = budget.total > 0
            ? (totalExpenses / budget.total) * 100
            : 0;

        res.status(200).json({
            budget: budget.total,
            totalExpenses,
            remaining,
            percentage: Math.round(percentage * 100) / 100
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Error loading budget'
        });
    }
};

// Update total budget
const updateBudget = async (req, res) => {
    try {
        const { total } = req.body;

        if (
            total === undefined ||
            total === null ||
            String(total).trim() === '' ||
            !Number.isFinite(Number(total)) ||
            Number(total) < 0
        ) {
            if (req.method === 'POST') {
                return res.redirect(
                    '/gifts?budgetError=invalid&budgetInput=' +
                    encodeURIComponent(String(total ?? ''))
                );
            }

            return res.status(400).json({
                message: 'Please enter a valid budget amount'
            });
        }

        let budget = await Budget.findOne();

        if (budget) {
            budget.total = Number(total);
            await budget.save();
        } else {
            budget = await Budget.create({
                total: Number(total)
            });
        }

        if (req.method === 'POST') {
            return res.redirect('/gifts');
        }

        return res.status(200).json({
            message: 'Budget updated successfully',
            budget: budget.total
        });
    } catch (error) {
        console.error(error);

        if (req.method === 'POST') {
            return res.redirect('/gifts?budgetError=server');
        }

        return res.status(400).json({
            message: 'Error updating budget'
        });
    }
};

module.exports = {
    getBudget,
    updateBudget
};
