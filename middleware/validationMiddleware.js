"use strict"
const validationMiddleware=(schema)=>{
   return async(req,res,next)=>{
   
    let reqData={ ...req.body};
    
    if(Object.keys(req.params).length) reqData={ ...reqData, ...req.params};
    if(Object.keys(req.query).length) reqData= { ...reqData, ...req.query};

    if(req.file) reqData={...reqData , image:req.file};
    
    const {error, value}=schema.validate(reqData,{convert:true});

    if(!error)
    {
     req.body=value;
     return next();
    }
    
    const message=error.details.map((i)=> i.message).join(", ");


    return res.status(400).json(
      {
      success:false,
      statusCode:400,
      message
   }
   );

   }
}

module.exports=validationMiddleware;