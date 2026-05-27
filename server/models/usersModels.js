const {Sequelize,DataTypes}=require('sequelize');
const sequelize=require('../utils/db-connection');

const booking = sequelize.define('booking',{
    user_id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false

    },
    user_name:{
        type:DataTypes.STRING,
        allowNull:false

    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false
    }
})
module.exports=booking;