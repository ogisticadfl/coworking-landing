import express from "express";
import cors from "cors";
import "dotenv/config"
import apiRouter from "./routes/apiRouter.js"

const app = express();
app.use(cors())
const PORT = process.env.PORT || 3001;


app.use('/api', apiRouter)

app.listen(PORT, () => {
  console.log(`Server start at ${PORT} port`);
});