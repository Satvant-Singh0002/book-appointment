const DB=require('../utils/db-connection');
const Users = require('../models/usersModels');

const adduser=async(req,res)=>{
    try{
        const {user_name,email,phone}=req.body;
        const user = await Users.create({
            user_name:user_name,
            email:email,
            phone:phone
        })
        res.status(200).send(`user created in database`);


    }catch(err){
        console.log(err);
        res.status(500).send(`error while creating user`);

    }
}
module.exports={
    adduser
}