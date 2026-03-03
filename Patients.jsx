import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import PatientCard from "../components/PatientCard"
import api from "../services/api"

const Patients = () => {
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: ""
  })

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients")
      setPatients(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post("/patients", form)
      setForm({ name: "", age: "", gender: "", contact: "" })
      fetchPatients()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        <Navbar />

        <h2 className="text-2xl font-bold mb-6">Patients</h2>

        {/* Add Patient Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-6 rounded-2xl mb-6 grid grid-cols-2 gap-4"
        >
          <input
            placeholder="Name"
            className="p-3 rounded bg-gray-900"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Age"
            type="number"
            className="p-3 rounded bg-gray-900"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <input
            placeholder="Gender"
            className="p-3 rounded bg-gray-900"
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          />

          <input
            placeholder="Contact"
            className="p-3 rounded bg-gray-900"
            value={form.contact}
            onChange={(e) =>
              setForm({ ...form, contact: e.target.value })
            }
          />

          <button className="col-span-2 bg-green-600 hover:bg-green-700 p-3 rounded">
            Add Patient
          </button>
        </form>

        {/* Patient List */}
        <div className="grid md:grid-cols-3 gap-6">
          {patients.map(patient => (
            <PatientCard key={patient._id} patient={patient} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Patients