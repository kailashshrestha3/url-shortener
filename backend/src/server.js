import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connecDb from "./config/dbConfig.js";

import shortUrl from "./routes/shortUrl.js";

dotenv.config();
connecDb();

const port = process.env.PORT || 5001;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use("/api/", shortUrl);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})