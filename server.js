import express, { json } from "express"
import 'dotenv/config'

const port = process.env.PORT
const app = express()

app.use(express.json())
app.get("/", (req, res) => {
    res.json({
        teste: "Oláaa internet"
    });
});

app.listen(port);