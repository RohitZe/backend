const mongoose=require('mongoose')

let dbString='mongodb+srv://mongopaglu:K5jlA8fGGPZljGGI@cluster0.kr5u5u8.mongodb.net/matchify'

async function connectToDatabase(){
    try {
      await mongoose.connect(dbString)
      console.log('Database connected')
    } catch (error) {
       console.error(error);
       throw error; 
    }
}

module.exports=connectToDatabase;