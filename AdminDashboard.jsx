import { useEffect, useState, useContext } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { AuthContext } from "../context/AuthContext"
import api from "../services/api"

const AdminDashboard = () => {
  const { user } = useContext(AuthContext)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/admin/analytics")
      setStats(res.data)
    } catch (err) {
      console.error(err)
      alert("Failed to load analytics")
    }
  }

  if (user.role !== "admin") {
    return <div className="text-white p-6">Access Denied</div>
  }

  if (!stats) return <div className="text-white p-6">Loading...</div>

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h1 className="text-2xl font-bold mb-6">Admin Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-purple-400 text-lg">Total Patients</h2>
            <p className="text-3xl font-bold mt-2">{stats.totalPatients}</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-blue-400 text-lg">Appointments</h2>
            <p className="text-3xl font-bold mt-2">{stats.totalAppointments}</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-green-400 text-lg">Prescriptions</h2>
            <p className="text-3xl font-bold mt-2">{stats.totalPrescriptions}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard