const axios=require('axios');
const cfg=require('../config/env');
async function enviarMensaje(id,text){
 return axios.post(cfg.instagramMessagesUrl,{
 recipient:{id},message:{text}
 },{params:{access_token:cfg.instagramAccessToken}});
}
module.exports={enviarMensaje};