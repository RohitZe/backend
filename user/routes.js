const express = require('express');
const router = express.Router();
const validationMiddleware = require('../middleware/validationMiddleware');
const { createUser } = require('./validation');
const database = require('./schema');
const bcrypt = require('bcrypt');
const { generateOTPAndExpirationTime, sendMail } = require('../utils/common');

router.post(
  '/register',
  validationMiddleware(createUser),
  async (req, res) => {
    try {
      const { firstName, lastName, email, password } = req.body;

      const existingUser = await database.findOne({ email });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          statusCode: 409,
          message: 'User already exists',
        });
      }

      const encryptedPass = await bcrypt.hash(password, 10);


      const { otp, expirationTime } = generateOTPAndExpirationTime();

      const newUser = new database({
        firstName,
        lastName,
        email,
        password: encryptedPass,
        otp,
        expirationTime,
      });

     
      await newUser.save();

      await sendMail(email, otp);

      return res.status(201).json({
        success: true,
        statusCode: 201,
        message: 'User created successfully',
      });
    } catch (err) {
      console.error('Register Error:', err);
      return res.status(500).json({
        success: false,
        statusCode: 500,
        message: 'Internal Server Error',
      });
    }
  }
);

//verity-otp 
// user will enter
// current time
// expirationtime
// current time>expiration time verify otp
// pass status isVerifed,status true

//login 
//email password
//email kya ye mere db 
//tbhi flow niche aayega
// validity of pass
// db mei save ek pass user ne enter kia
// bcrypt.compare (encrypted)-->decrypt ==user enter pass ke sath
// isVerified true
// generate the token
// db mei save token 


module.exports = router;
