import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

const Signup = () => {
  const { register } = useContext(AuthContext)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient"
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await register(form)
    navigate("/dashboard")
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="backdrop-blur-lg bg-white/10 p-8 rounded-2xl w-96 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center">Clinic Signup</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Name"
            className="w-full p-3 rounded bg-gray-800"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-gray-800"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-gray-800"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="w-full p-3 rounded bg-gray-800"
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="patient">Patient</option>
            <option value="receptionist">Receptionist</option>
            <option value="doctor">Doctor</option>
          </select>

          <button className="w-full bg-green-600 hover:bg-green-700 p-3 rounded">
            Signup
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have account?{" "}
          <Link to="/login" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup