import { useEffect, useState, useContext } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import AppointmentCard from "../components/AppointmentCard"
import { AuthContext } from "../context/AuthContext"
import api from "../services/api"

const Appointments = () => {
  const { user } = useContext(AuthContext)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments")
      setAppointments(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status })
      setAppointments(prev =>
        prev.map(a => (a._id === id ? { ...a, status } : a))
      )
    } catch (err) {
      console.error(err)
    }
  }

  if (loading)
    return <div className="text-white p-4">Loading appointments...</div>

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4">Appointments</h1>

        {appointments.length === 0 && <p>No appointments yet.</p>}

        <div className="grid md:grid-cols-3 gap-6">
          {appointments.map(a => (
            <AppointmentCard
              key={a._id}
              appointment={{ ...a, patientName: a.patient?.name }}
              onUpdateStatus={
                user.role === "doctor" || user.role === "receptionist"
                  ? updateStatus
                  : null
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Appointments
