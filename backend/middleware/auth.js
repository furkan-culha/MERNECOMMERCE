const User = require("../models/user.js")
const jwt = require("jsonwebtoken")

const authenticationMid = async(req,res,next) => {
    let token = req.cookies.token

    // Authorization header'ından da kontrol et
    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(" ")[1]
    }

    if(!token) {
        return res.status(500).json({message:"Erişim için lütfen login olunuz"})
    }

    try {
        const decodedData = jwt.verify(token, "SECRETTOKEN")

        if(!decodedData) {
            return res.status(500).json({message:"Erişim tokenınız geçersizdir"})
        }

        req.user = await User.findById(decodedData.id)
        next()
    } catch (error) {
        return res.status(500).json({message:"Token doğrulama başarısız"})
    }
}

const roleChecked = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({message: "Erişim için lütfen login olunuz"})
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({message: "Giriş için izniniz bulunmamaktadır"})
        }
        next()
    }
}

module.exports = {authenticationMid,roleChecked}