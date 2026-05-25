import express from 'express'
import * as db from './data/db.js'

const app = express();

app.use(express.json());

const PORT = 3000;





app.listen(PORT,()=>{console.log(`Server runs on ${PORT}`)})