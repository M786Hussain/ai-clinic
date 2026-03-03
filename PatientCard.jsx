import { useState } from "react"
import api from "../services/api"

const PatientCard = ({ patient }) => {
  const [timeline, setTimeline] = useState(null)
  const [open, setOpen] = useState(false)

  const fetchTimeline = async () => {
    try {
      const res = await api.get(`/patients/${patient._id}/timeline`)
      setTimeline(res.data)
      setOpen(true)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="bg-gray-800 p-5 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold text-blue-400">
        {patient.name}
      </h3>

      <p className="text-sm text-gray-400">
        Age: {patient.age} | Gender: {patient.gender}
      </p>

      <p className="text-sm text-gray-400 mb-3">
        Contact: {patient.contact}
      </p>

      <button
        onClick={fetchTimeline}
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm"
      >
        View Timeline
      </button>

      {open && timeline && (
        <div className="mt-4 text-sm text-gray-300">
          <h4 className="font-semibold mb-2">Appointments:</h4>
          {timeline.appointments?.map(a => (
            <p key={a._id}>• {new Date(a.date).toLocaleDateString()} - {a.status}</p>
          ))}

          <h4 className="font-semibold mt-3 mb-2">Prescriptions:</h4>
          {timeline.prescriptions?.map(p => (
            <p key={p._id}>• {new Date(p.createdAt).toLocaleDateString()}</p>
          ))}
        </div>
      )}
    </div>
  )
}

export default PatientCard