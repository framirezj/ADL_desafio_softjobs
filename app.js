import express from 'express'
import pool from "./config/db.js"
import userRouter from './routes/user.route.js'
import morgan from 'morgan'
import cors from 'cors'

const app = express()

app.get("/", (req, res) => {
    res.json({message: "Holaa Mundo!!"})
})

app.use(cors())
app.use(morgan('combined'));
app.use(express.json())
app.use("/", userRouter)

const PORT = 3000
app.listen(PORT, () => {
    console.log("SERVER ON!!")
    console.log(`http://localhost:${PORT}`)
})