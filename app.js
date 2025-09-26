import express from 'express'

const app = express()

app.get("/", (req, res) => {
    res.json({message: "Holaa Mundo!!"})
})

const PORT = 3000
app.listen(PORT, () => {
    console.log("SERVER ON!!")
    console.log(`http://localhost:${PORT}`)
})