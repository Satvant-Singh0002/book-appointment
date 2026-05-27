const express=require('express');
const app = express();
const DB=require('./utils/db-connection');
const userRoutes=require('./Routes/usersRoutes');
const users=require('./models/usersModels');
const cors=require('cors');
app.use(cors());
app.use(express.json());
app.use('/api',userRoutes);
DB.sync({alter:true}).then(()=>{
const port = 3000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
}).catch((error)=>{
    console.log(error);
})
