const nodemailer=require('nodemailer')
module.exports.generateOTPAndExpirationTime=()=>{
  const otp=Math.floor(100000+(Math.random()*900000)).toString();
  const expirationTime = new Date(Date.now() + 10 * 60 * 1000);
  return {otp,expirationTime}
}



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rohitwork42@gmail.com",
    pass: "hbntxmzexebopdnr",
  },
});

module.exports.sendMail = async (email, otp) => {
  const info = await transporter.sendMail({
    from: '"Maddison Foo Koch" <rohitwork42@gmail.com>',
    to: email,
    subject: "Hello ✔",
    text: "Hello world?",
    html: `<p>Your OTP is <strong>${otp}</strong></p>`,
  });

  console.log("Message sent:", info.messageId);
};