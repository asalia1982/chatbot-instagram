require('dotenv').config();
module.exports={
 port:process.env.PORT||3000,
 verifyToken:process.env.VERIFY_TOKEN,
 instagramAccessToken:process.env.INSTAGRAM_ACCESS_TOKEN,
 instagramMessagesUrl:process.env.INSTAGRAM_MESSAGES_URL
};