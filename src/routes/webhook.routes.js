const r=require('express').Router();
const c=require('../controllers/webhook.controller');
r.get('/',c.verify); r.post('/',c.receive);
module.exports=r;