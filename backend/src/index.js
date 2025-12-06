import express from 'express'
import 'dotenv/config'
import { sql } from './config/neon.js'
import transactions from './routes/transactions.js'
import cors from 'cors'
const app = express()

const PORT = process.env.PORT || 5000
app.use(cors())
app.use(express.json())

app.use('/api/transactions',transactions)

async function initDb() {
    try {
        await sql` CREATE TABLE IF NOT EXISTS transactions(
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        created_at DATE NOT NULL DEFAULT CURRENT_DATE

        )`
        console.log('DB INITIALIZED ');

    } catch (error) {
        console.log('ERROR', error.message);

    }

}

app.get('/', (req, res) => {
    res.send('Hey there this is fine')
})








initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is listening to port :${PORT}`)
    })
})