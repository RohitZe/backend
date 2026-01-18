const express=require('express');
const app=express();
const connectToDatabase=require('./database/dbConnection');


const userModule=require('./user/routes');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/health',async (req,res)=>{
   
  res.json({
    health:"ok",
    status:"Hello from Server"
  })

})

//hbntxmzexebopdnr
app.use('/api/v1/users',userModule);

async function startServer(){
  try {
     await connectToDatabase();
     app.listen(3001,()=>{
     console.log('server is running')
    })
  } catch (error) {
    console.log(error);
  }
}

startServer();







//to teach
//saturday
//behaviour of require difference between import export iifee
//connecting database with mongoose production for db connection n running server
//params and search query
//rest api 
//building a register api following rest standards
//saving the user in the database 
//putting validation without middleware 
//building a database model for user model using mongoose


//middleware
// function middle route or request handler database



















// async function startServer() {
//     try {
//         await connectToDatabase();  
//         console.log("Database connected")

//         app.listen(5000, () => {
//             console.log("Server running on port 5000");
//         });
//     } catch (error) {
//         console.error("Failed to start server: DB connection error", error);
//         process.exit(1);
//     }
// }

// startServer();























// const mongoose=require('mongoose');
// let dbString='mongodb+srv://mongopaglu:K5jlA8fGGPZljGGI@cluster0.kr5u5u8.mongodb.net/matchify';
// const connectToDatabase = async () => {
//   try {
//     await mongoose.connect(dbString);
//     console.log("Connected to Database");
//   } catch (error) {
//     console.error("Database connection failed:", error);
//     throw error; 
//   }
// };



// module.exports = connectToDatabase;