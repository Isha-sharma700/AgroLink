const express = require('express');
const mongoose=require('mongoose');
const cors=require('cors');
require('dotenv').config();


const app=express();
const PORT=process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const sampleRoutes =require('./routes/index');
app.use('/api',sampleRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log('MONGODB Connected');
    app.listen(PORT,()=> console.log(`Server running on port ${PORT}`));
})
.catch(err => console.error('MongoDB connection failed : ' ,err));