const User = require("../models/user.js")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const cloudinary = require("cloudinary").v2
const crypto = require("crypto")
const nodemailer = require("nodemailer")

const register = async(req,res) => {

const avatar = await cloudinary.uploader.upload(req.body.avatar, {
    folder:"avatars",
    width:130,
    crop:"scale"
})

const {name,email,password} = req.body
const user = await User.findOne({email})
if (user) {
    return res.status(500).json("message:Böyle bir kullanıcı zaten var")
}

const passwordHash = await bcrypt.hash(password,10)

if (password.length < 6) {
    return res.status(500).json({message:"Şifre 6 karakterden küçük olamaz"})
}

const newUser = await User.create({name,email,password:passwordHash,
    avatar:{
        public_id:avatar.public_id,
        url:avatar.secure_url
    }

})

const token =  jwt.sign({id:newUser._id},
    "SECRETTOKEN", {expiresIn:"1h"}
)

const cookieOptions = {
    httpOnly:true,
    expires:new Date(Date.now() + 5 * 24 * 60 * 60*1000)
}

res.status(201).cookie("token",token, cookieOptions).json({
    newUser,
    token,
  
    
})
  
}
const login = async(req,res) => {
    const {email,password} = req.body
    console.log("LOGIN ENDPOINT HIT", { email, password });
    const user = await User.findOne({email})
    if(!user) {
        console.log("LOGIN: User not found", email);
        return res.status(500).json({message:"Böyle bir kullanıcı bulunamadı"})
    }
    const comparePassword = await bcrypt.compare(password, user.password)

    if(!comparePassword) {
        console.log("LOGIN: Wrong password", email);
        return res.status(500).json({message:"Yanlış şifre girdiniz"})
    }

    const token = await jwt.sign({id:user._id},
        "SECRETTOKEN", ({expiresIn:"1h"})
    )

    const cookieOptions = {
        httpOnly:true,
        expires:new Date(Date.now() + 5 * 24 * 60 * 60*1000)
    }

    console.log("LOGIN: Success", email);
    res.status(200).cookie("token",token, cookieOptions).json({
        user,
        token
    })
}
const logout = async(req,res) => {
    const cookieOptions = {
    httpOnly:true,
    expires:new Date(Date.now() )
}
res.status(200).cookie("token",null, cookieOptions).json({
    message:"Çıkıi işlemi başarılı"
})
}
const forgotPassword  = async(req,res) => {
    const user = await User.findOne({email: req.body.email})
console.log(user);

    if(!user) {
        return res.status(500).json({message:"Böyle bir kullanıcı bulunamadı"})
    }

    const resetToken = crypto.randomBytes(20).toString("hex")

    user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex")
    user.resetPasswordExpire = Date.now() + 5* 60 * 1000

    await user.save({validateBeforeSave:false})

    const passwordUrl = `http://localhost:5173/reset/${resetToken}`

    const message = `Şifreni sıfırlamak için kullanacağın token : ${passwordUrl}`

    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_HOST,
            port: process.env.MAILTRAP_PORT,
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASS,
            },

        })

        const mailData = {
            from: process.env.MAILTRAP_FROM,
            to: req.body.email,
            subject: "Şifre sıfırlama",
            text: message
        }
        await transporter.sendMail(mailData)
console.log(process.env.MAILTRAP_USER)
console.log(process.env.MAILTRAP_PASS)

        res.status(200).json({message:"Mailinizi kontrol ediniz"})
    } catch (error) {
        console.error("Mailtrap hatası:", error)
        user.resetPasswordToken = undefined
        user.resetPasswordExpire = undefined
        await user.save({validateBeforeSave:false})
        return res.status(500).json({message:"E-posta gönderilirken bir hata oluştu: " + error.message})
    }

}

const resetPassword = async(req,res) => {
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex")

    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire:{$gt: Date.now()}
    })

    if(!user) {
        return res.status(500).json({message:"Geçersiz token"})
    }

    // Şifreyi hash'le
    const passwordHash = await bcrypt.hash(req.body.password, 10)
    user.password = passwordHash
    user.resetPasswordExpire = undefined
    user.resetPasswordToken = undefined
    
    // Veritabanına kaydet
    await user.save()

    const token = jwt.sign({id:user._id}, "SECRETTOKEN", {expiresIn:"1h"})

    const cookieOptions = {
        httpOnly:true,
        expires:new Date(Date.now() + 5 * 24 * 60 * 60*1000)
    }

    res.status(200).cookie("token",token, cookieOptions).json({
        user,
        token
    })
}

const userDetail = async(req,res,next) => {
    const user = await User.findById(req.user.id)
    res.status(200).json({
        user
    })
}

module.exports = {register, login,forgotPassword,resetPassword,logout,userDetail}