

import { useEffect, useState, useContext } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { AuthContext } from "../context/AuthContext"
import api from "../services/api"

const Analytics = () => {
  const { user } = useContext(AuthContext)
  const [data, setData] = useState(null)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/admin/analytics")
      setData(res.data)
    } catch (err) {
      console.error(err)
      alert("Access denied or failed")
    }
  }

  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950 text-white">
        Access Denied
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-950 text-white">
        Loading Analytics...
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h1 className="text-3xl font-bold mb-6">System Analytics</h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
            <h2 className="text-purple-400 text-lg">Total Patients</h2>
            <p className="text-4xl font-bold mt-3">
              {data.totalPatients}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
            <h2 className="text-blue-400 text-lg">Total Appointments</h2>
            <p className="text-4xl font-bold mt-3">
              {data.totalAppointments}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
            <h2 className="text-green-400 text-lg">Total Prescriptions</h2>
            <p className="text-4xl font-bold mt-3">
              {data.totalPrescriptions}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
