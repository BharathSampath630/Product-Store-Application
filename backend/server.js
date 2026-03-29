import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT  = process.env.PORT ||3000;

console.log(PORT);

app.use(express.json()); //to parse the incoming request body as JSON
app.use(cors());
app.use(helmet());  //helemt is a security middleware that helps to secure the app by setting various HTTP headers.
app.use(morgan('dev')); //log the results

app.get("/", (req, res) => {
    res.send("Hello from the backend");
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});