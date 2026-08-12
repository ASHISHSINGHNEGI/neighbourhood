import cors from 'cors';
import express, { type Request, type Response } from "express";
import { route } from "./routes";

const app = express()
const port = process.env.PORT || 3000

app.use(cors({
  origin: true, // This reflects the request origin
  credentials: true,
}))
app.use(express.json());


app.get('/health', (req: Request, res: Response) => {
    res.send({ status: 'ok server is running' })
})

app.use('/api', route)

// Boot up DB and start server
app.listen(port, async () => {
    console.log(`Server is running on port ${port}`);
});