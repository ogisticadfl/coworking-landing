import express from "express";
import cors from "cors";
import "dotenv/config"
import apiRouter from "./routes/apiRouter.js"

const app = express();
app.use(express.json());
app.use(cors())
const PORT = process.env.PORT || 3001;


app.use('/api', apiRouter)

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server start at ${PORT} port`);
});