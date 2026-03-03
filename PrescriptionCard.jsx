

import React from "react"

const PrescriptionCard = ({ prescription }) => {
  const { patientName, medicines, notes, createdAt } = prescription

  return (
    <div className="bg-gray-800 p-5 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold text-blue-400">
        {patientName || "Unknown Patient"}
      </h3>

      <p className="text-sm text-gray-400">
        Date: {new Date(createdAt).toLocaleDateString()}
      </p>

      <div className="mt-3">
        <h4 className="font-semibold text-gray-300">Medicines:</h4>
        <ul className="list-disc list-inside text-gray-400 text-sm">
          {medicines?.map((med, index) => (
            <li key={index}>{med}</li>
          ))}
        </ul>
      </div>

      {notes && (
        <p className="text-sm text-gray-400 mt-2">
          Notes: {notes}
        </p>
      )}
    </div>
  )
}

export default PrescriptionCard
