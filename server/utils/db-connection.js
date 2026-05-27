const {Sequelize}=require('sequelize');

const sequelize=new Sequelize('bookAppointment','root','sat2002',{
    host:'localhost',
    dialect:"mysql"
});
(async()=>{
    try{
        await sequelize.authenticate();
        console.log('Connection has been established successfully');
    }catch(err){
        console.log('unable to connect database',err);

    }
})();
module.exports=sequelize;