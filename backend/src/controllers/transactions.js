import { sql } from "../config/neon.js";

async function deleteTransactions(req, res) {
  try {
    const { id } = req.params;

    // Validate ID
    if (isNaN(parseInt(id))) {
      return res.status(400).json({ success: false, message: "Invalid transaction id" });
    }

    // Correct SQL syntax + return deleted row
    const result = await sql`
      DELETE FROM transactions 
      WHERE id = ${id} 
      RETURNING *
    `;

    // Check if transaction exists
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Transaction not found!" });
    }

    // Success response
    return res.status(200).json({
      success: true,
      message: "Transaction deleted!",
      deleted: result[0]
    });

  } catch (error) {
    console.log("Delete error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
}


async function GetUserTransactions(req, res) {
  try {
    const { userId } = req.params;
    console.log(userId);
    const transactions = await sql`
               SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC
               `

    res.status(201).json({
      success: true,
      transactions
    })


  } catch (error) {
    console.log("error", error);
    res.status(500).json({ success: false, msg: error.message })

  }
}

async function addTransactions(req, res) {
  try {
    const { title, amount, category, user_id } = req.body;
    if (!title || amount === undefined || !category || !user_id) {
      return res.status(400).json({ success: false, msg: "All fields ar required!" })
    }

    const transactions = await sql`
        INSERT INTO transactions(user_id, title, amount, category)
        VALUES (${user_id}, ${title},${amount}, ${category})
        RETURNING *
        `

    res.status(201).json({
      success: true,
      transaction: transactions[0]

    })



  } catch (error) {
    console.log("error", error);
    res.status(500).json({ success: false, msg: error.message })

  }

}

async function GetUserTransactionsSummary(req, res) {
  try {
    const { userId } = req.params;
    const balanceResult = await sql`
    SELECT COALESCE(SUM(amount),0) as balance FROM transactions WHERE user_id = ${userId}
    `
    const incomeResult = await sql`
    SELECT COALESCE(SUM(amount),0) as income FROM transactions WHERE user_id = ${userId} AND amount > 0
    `
    const ExpenseResult = await sql`
    SELECT COALESCE(SUM(amount),0) as expense FROM transactions WHERE user_id = ${userId} AND amount < 0
    `
    res.status(200).json({
      success: true,
      balance: balanceResult[0].balance,
      income: incomeResult[0].income,
      expense: ExpenseResult[0].expense

    })
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ success: false, msg: error.message })
  }
}
export { GetUserTransactions, deleteTransactions, addTransactions, GetUserTransactionsSummary }

