const userModel = require("../models/user.model")
const UserModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require ("../services/email.service")

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 3 * 24 * 60 * 60 * 1000 // 3 jours, comme le token
}

// register
async function userRegisterController(req, res) {
  const { email, password, name } = req.body

  const isExists = await userModel.findOne({
    email: email
  })

  if (isExists) {
    return res.status(422).json({
      message: "User already exist with that email",
      status: "failed"
    })
  }

  const user = await userModel.create({
    email, password, name
  })

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
  res.cookie("token", token, cookieOptions)
  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name
    },
    token
  })

  await emailService.sendRegistrationEmail(user.email, user.name)
}

//login

async function userLoginController(req, res) {
  const { email, password, name } = req.body || {}

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ message: "Email et mot de passe requis" })
  }

  const user = await userModel.findOne({ email }).select('+password')

  if (!user) {
    return res.status(401).json({
      message: "email or password is Invalid"
    })
  }

  const isValidPassword = await user.comparePassword(password)
  if (!isValidPassword) {
    return res.status(401).json({
      message: "email or password is Invalid"
    })
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
  res.cookie("token", token, cookieOptions)
  res.status(200).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name
    },
    token
  })
  res.write('login successfull')
}

module.exports = { userRegisterController, userLoginController }