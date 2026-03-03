import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import api from "../services/api"

const RiskFlags = () => {
  const [patients, setPatients] = useState([])

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients")
      const risky = res.data.filter(p => p.riskLevel === "high")
      setPatients(risky)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4 text-red-400">
          High Risk Patients
        </h1>

        {patients.length === 0 && <p>No high risk patients.</p>}

        {patients.map(p => (
          <div
            key={p._id}
            className="bg-gray-800 p-4 rounded-xl mb-3 border border-red-500"
          >
            <h3 className="font-semibold">{p.name}</h3>
            <p>Condition: {p.condition}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RiskFlags