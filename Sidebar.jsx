import { Link, useLocation } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Brain,
  BarChart3,
  LogOut
} from "lucide-react"

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext)
  const location = useLocation()

  const linkClass = (path) =>
    `flex items-center gap-3 p-3 rounded-lg transition ${
      location.pathname === path
        ? "bg-blue-600"
        : "hover:bg-gray-700"
    }`

  return (
    <div className="w-64 bg-gray-900 p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-8 text-blue-400">
          AI Clinic
        </h2>

        <div className="space-y-2 text-sm">

          <Link to="/dashboard" className={linkClass("/dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          {(user?.role === "admin" ||
            user?.role === "receptionist" ||
            user?.role === "doctor") && (
            <Link to="/patients" className={linkClass("/patients")}>
              <Users size={18} />
              Patients
            </Link>
          )}

          <Link to="/appointments" className={linkClass("/appointments")}>
            <Calendar size={18} />
            Appointments
          </Link>

          {(user?.role === "doctor" ||
            user?.role === "admin" ||
            user?.role === "patient") && (
            <Link to="/prescriptions" className={linkClass("/prescriptions")}>
              <FileText size={18} />
              Prescriptions
            </Link>
          )}

          {user?.role === "doctor" && (
            <Link to="/ai" className={linkClass("/ai")}>
              <Brain size={18} />
              AI Diagnosis
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/analytics" className={linkClass("/analytics")}>
              <BarChart3 size={18} />
              Analytics
            </Link>
          )}
        </div>
      </div>

      <button
        onClick={logout}
        className="flex items-center gap-2 p-3 rounded-lg hover:bg-red-600 text-sm"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  )
}

export default Sidebar