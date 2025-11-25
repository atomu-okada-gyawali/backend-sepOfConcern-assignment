import express, { Application, Request, Response } from "express";
import bodyParser from "body-parser";

const app: Application = express();
const PORT: number = 3000;
app.use(bodyParser.json());
app.use("/api/users",)


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
