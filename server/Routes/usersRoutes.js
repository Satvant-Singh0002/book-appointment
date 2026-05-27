const express=require('express');
const router = express.Router();

const usersControllers=require('../Controllers/usersControllers');

router.post('/book',usersControllers.adduser);
module.exports=router;