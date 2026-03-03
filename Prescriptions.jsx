import { useEffect, useState, useContext } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import PrescriptionCard from "../components/PrescriptionCard"
import { AuthContext } from "../context/AuthContext"
import api from "../services/api"

const Prescriptions = () => {
  const { user } = useContext(AuthContext)
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    patient: "",
    medicines: "",
    notes: ""
  })

  useEffect(() => {
    fetchPrescriptions()
  }, [])

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get("/prescriptions")
      setPrescriptions(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      await api.post("/prescriptions", {
        patient: form.patient,
        medicines: form.medicines.split(","),
        notes: form.notes
      })

      setForm({ patient: "", medicines: "", notes: "" })
      fetchPrescriptions()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading)
    return <div className="text-white p-4">Loading prescriptions...</div>

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4">Prescriptions</h1>

        {user.role === "doctor" && (
          <div className="bg-gray-800 p-5 rounded-2xl mb-6">
            <h2 className="text-lg font-semibold mb-3">
              Create Prescription
            </h2>

            <input
              type="text"
              placeholder="Patient ID"
              value={form.patient}
              onChange={e =>
                setForm({ ...form, patient: e.target.value })
              }
              className="w-full p-2 rounded bg-gray-700 mb-3"
            />

            <input
              type="text"
              placeholder="Medicines (comma separated)"
              value={form.medicines}
              onChange={e =>
                setForm({ ...form, medicines: e.target.value })
              }
              className="w-full p-2 rounded bg-gray-700 mb-3"
            />

            <textarea
              placeholder="Notes"
              value={form.notes}
              onChange={e =>
                setForm({ ...form, notes: e.target.value })
              }
              className="w-full p-2 rounded bg-gray-700 mb-3"
            />

            <button
              onClick={handleCreate}
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
            >
              Create
            </button>
          </div>
        )}

        {prescriptions.length === 0 && (
          <p>No prescriptions found.</p>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {prescriptions.map(p => (
            <PrescriptionCard
              key={p._id}
              prescription={{
                ...p,
                patientName: p.patient?.name
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Prescriptions