const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        require:true,
    },
    lastName:{
        type:String,
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
       type:String,
       require:true
    },
    otp:{
        type:String,
        default:""
    },
    expirationTime:{
       type:Date,
       default:""
    },
    status:{
      type:Boolean,
      enum:[true,false],
      default:false
    },
    isVerified:{
        type:Boolean,
        enum:['true','false'],
        default:false
    }
},{timestamps:true})

module.exports=mongoose.model('User',userSchema);