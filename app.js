import express from 'express'
import pool from "./config/db.js"
import userRouter from './routes/user.route.js'

const app = express()

app.get("/", (req, res) => {
    res.json({message: "Holaa Mundo!!"})
})

app.use(express.json())
app.use("/users", userRouter)

const PORT = 3000
app.listen(PORT, () => {
    console.log("SERVER ON!!")
    console.log(`http://localhost:${PORT}`)
})