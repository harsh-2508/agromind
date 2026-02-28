
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
require('dotenv').config();

const app=express();

//middlewares
app.use(cors());
app.use(express.json());

//Route
app.get('/',(req,res)=>{
  res.send('AgroMind API is running...')
})

//Database Connection
const PORT=process.env.PORT || 5000;
mongoose.connect(process.env.URI)
  .then(()=>{
    app.listen(PORT,()=> console.log(`server is connected at port ${PORT} and database connected.`))
  })
  .catch((err)=>console.log(err));
  