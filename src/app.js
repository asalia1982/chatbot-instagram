const express=require('express');
const {port}=require('./config/env');
const routes=require('./routes/webhook.routes');
const app=express();
app.use(express.json());
app.get('/',(q,s)=>s.json({status:'ok'}));
app.get('/health',(q,s)=>s.json({health:'ok'}));
app.use('/webhook',routes);
app.listen(port,()=>console.log('Running',port));