import express from 'express'
import * as db from './data/db.js'

import cors from 'cors';



const app = express();

app.use(express.json());
app.use(cors());
const PORT = 3000;

app.get('/orders',(req,res) =>{
    const orders = db.getAllOrders()
    return res.status(200).json(orders)
})
app.get('/orders/:id',(req,res) =>{
    const id = +req.params.id;
    if(!id)
    {
        return res.status(200).json({message:"Missing id"})
    }
    const order = db.getOrderById(id)
    if(!order)
    {
        return res.status(400).json({message:"Order not found"})
    }
    return res.status(200).json(order)
})
app.post('/orders',(req,res) =>{
    const {name,product,deadline} = req.body
    if(!name || !product || !deadline)
    {return res.status(400).json({message:"Hiányos adatok"})}
    const saved = db.saveOrder(name,product,deadline)
    return res.status(201).json(saved.lastInsertRowid)
})
app.delete('/orders/:id',(req,res) =>{
    const id = +req.params.id;
    if(!id)
    {
        return res.status(400).json({message:"Missing id"})
    }
    const order = db.getOrderById(id)
    if(!order)
    {
        return res.status(200).json({message:"Order not found"})
    }
    db.deleteOrder(id)
    return res.status(204).json({message:"Delete was successful"})
})



app.listen(PORT,()=>{console.log(`Server runs on ${PORT}`)})