const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  host: "smtp.zoho.in",
  port: 465,
  secure: true,
  auth: {
    user: "saumyadeephere@zohomail.in",
    pass: "Y8X2Qgws22WL"
  }
})

transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Verify Error:", error)
  } else {
    console.log("SMTP credentials are working perfectly ✅")
  }
})