import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api, { getError } from "../api"

// Login aur Signup dono isi form se bante hain
const AuthForm = ({ isSignup }) => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const field = (name, label, type = "text", required = true) => (
    <label>
      {label}
      <input type={type} required={required} value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </label>
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    const { firstName, lastName, email, password } = form
    try {
      if (isSignup) {
        // khali lastName backend reject karta hai, is liye bhejte hi nahi
        await api.post("/signup", { firstName, email, password, lastName: lastName.trim() || undefined })
      }
      await api.post("/login", { email, password })
      navigate("/chat")
    } catch (err) {
      setError(getError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth">
      <form onSubmit={handleSubmit}>
        <h1>{isSignup ? "Create account" : "Log in"}</h1>
        {isSignup && field("firstName", "First name")}
        {isSignup && field("lastName", "Last name (optional)", "text", false)}
        {field("email", "Email", "email")}
        {field("password", "Password", "password")}
        {isSignup && <small>8+ characters with a capital letter, small letter, number and symbol.</small>}
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={loading}>
          {loading ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </button>
        <p>
          {isSignup ? "Have an account? " : "New here? "}
          <Link to={isSignup ? "/" : "/signup"}>{isSignup ? "Log in" : "Create account"}</Link>
        </p>
      </form>
    </main>
  )
}

export default AuthForm
