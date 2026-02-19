import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./login.css"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password
      })

      alert(res.data.message)
      navigate("/dashboard")

    } catch (err) {
      alert(err.response.data.message)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email" />

        <input type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password" />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  )
}

export default Login
