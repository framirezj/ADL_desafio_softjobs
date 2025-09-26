import express from 'express'

const router = express.Router()

router.get("/", async (req, res) => {
    res.json({message: "hola desde router user"})
})


export default router
