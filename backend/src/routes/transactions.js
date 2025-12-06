import express from 'express'
import { addTransactions, deleteTransactions, GetUserTransactions, GetUserTransactionsSummary } from '../controllers/transactions.js';
const router = express.Router()


router.delete('/:id', deleteTransactions)
router.get('/:userId', GetUserTransactions)
router.post('/', addTransactions)
router.get('/summary/:userId', GetUserTransactionsSummary)

export default router