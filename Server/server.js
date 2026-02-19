import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import bcrypt from "bcryptjs"

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/reactAuth")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err))

const UserSchema = new mongoose.Schema({
  email: String,
  password: String
})

const User = mongoose.model("User", UserSchema)

// REGISTER
app.post("/register", async (req, res) => {
  const { email, password } = req.body

  const existing = await User.findOne({ email })
  if (existing) {
    return res.status(400).json({ message: "User already exists" })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const newUser = new User({
    email,
    password: hashedPassword
  })

  await newUser.save()

  res.json({ message: "User Registered Successfully" })
})

// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })

  if (!user) {
    return res.status(400).json({ message: "User not found" })
  }

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" })
  }

  res.json({ message: "Login Successful" })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})
