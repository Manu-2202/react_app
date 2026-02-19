import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import emailjs from "@emailjs/browser"
import "./signin.css"

function Signin() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [generatedOtp, setGeneratedOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)

  // SEND OTP
  const sendOtp = () => {
    if (!email || !password) {
      alert("Please fill Email & Password")
      return
    }

    const randomOtp = Math.floor(100000 + Math.random() * 900000)
    setGeneratedOtp(randomOtp.toString())

    emailjs.send(
      "service_4dbqtq5",
      "template_rgvm2kf",
      {
        passcode: randomOtp,
        time: "15 minutes",
        to_email: email
      },
      "74V08uEDqKGgkl8aJ"
    )
    .then(() => {
      alert("OTP Sent Successfully ✅")
      setOtpSent(true)
    })
    .catch((error) => {
      console.log(error)
      alert("Failed to send OTP ❌")
    })
  }

  // VERIFY + REGISTER
  const verifyOtp = async () => {
    if (otp !== generatedOtp) {
      alert("Invalid OTP ❌")
      return
    }

    try {
      const res = await axios.post("http://localhost:5000/register", {
        email,
        password
      })

      alert(res.data.message)
      navigate("/login")

    } catch (err) {
      console.log(err)
      alert(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign Up</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" onClick={sendOtp}>
          Send OTP
        </button>

        {otpSent && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
            />

            <button className="btn verify" onClick={verifyOtp}>
              Verify & Register
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Signin
