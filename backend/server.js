import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connecDB from './db/database.js'
import himalayanRoute from './route/himalayanRoute.js'

const app = express();
dotenv.config();

// Database connection
connecDB();

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:['POST','GET','PUT','DELETE'],
    credentials: true,
}))
app.use(express.json())

// Routes
app.use('/api/himalayan', himalayanRoute);

app.get('/',(req,res) =>{
    res.send("Api working....")
})

const port = process.env.PORT || 4000;

app.listen(port,() =>{
    console.log(`server run at http://localhost:${port}`)
})

