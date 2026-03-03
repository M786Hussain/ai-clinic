import React from "react"

const AppointmentCard = ({ appointment, onUpdateStatus }) => {
  const { patientName, date, status } = appointment

  return (
    <div className="bg-gray-800 p-5 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold text-blue-400">
        {patientName || "Unknown Patient"}
      </h3>

      <p className="text-sm text-gray-400">
        Date: {new Date(date).toLocaleString()}
      </p>

      <p className="text-sm text-gray-400 mb-3">
        Status: <span className="capitalize">{status}</span>
      </p>

      {onUpdateStatus && (
        <div className="flex gap-2">
          {["pending", "confirmed", "completed"].map(s => (
            <button
              key={s}
              onClick={() => onUpdateStatus(appointment._id, s)}
              className={`px-3 py-1 rounded text-sm ${
                status === s ? "bg-blue-600" : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default AppointmentCard