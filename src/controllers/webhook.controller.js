const cfg=require('../config/env');
const {generarRespuesta}=require('../services/chatbot.service');
const {enviarMensaje}=require('../services/instagram.service');
exports.verify=(req,res)=>{
 const m=req.query['hub.mode'],t=req.query['hub.verify_token'],c=req.query['hub.challenge'];
 if(m==='subscribe'&&t===cfg.verifyToken)return res.status(200).send(c);
 res.sendStatus(403);
};
exports.receive=async(req,res)=>{
 res.sendStatus(200);
 const entries=req.body.entry||[];
 for(const e of entries){
  for(const ev of (e.messaging||[])){
   const id=ev.sender?.id; const txt=ev.message?.text;
   if(id&&txt){await enviarMensaje(id,generarRespuesta(txt));}
  }
 }
};