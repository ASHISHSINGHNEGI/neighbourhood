import express, { type Request, type Response } from "express";
import cors from 'cors'

const app = express()
const port = process.env.PORT || 3000

app.use(cors())

app.get('/health', (req: Request, res: Response) => {
    res.send({ status: 'ok' })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})