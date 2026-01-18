const Joi=require('joi');

const createUser=Joi.object({
    firstName:Joi.string().min(2).max(50).required().messages({
        "any.required":"First name is required",
        "string.empty":"First name cannot be empty"
    }),
    lastName: Joi.string().max(50).allow("").messages({
        "string.max":"Last name must be less than or equal to 50 characters"
    }),
    email:Joi.string().email().required().trim().lowercase().message({
        "any.required":"Email is required",
        "string.email":"Invalid Format",
        "string.empty":"Email cannot be empty"
    }),
    password: Joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
})

module.exports={createUser}