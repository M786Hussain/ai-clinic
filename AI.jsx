import { useState, useContext } from "react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { AuthContext } from "../context/AuthContext"
import api from "../services/api"

const AI = () => {
  const { user } = useContext(AuthContext)
  const [symptoms, setSymptoms] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const handleCheck = async () => {
    try {
      setLoading(true)
      const res = await api.post("/ai/symptom-checker", {
        symptoms
      })
      setResult(res.data.result)
    } catch (err) {
      console.error(err)
      alert("AI request failed")
    } finally {
      setLoading(false)
    }
  }

  if (user.role !== "doctor") {
    return (
      <div className="text-white p-6">
        Access Denied — Only Doctors Can Use AI
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Navbar />
        <h1 className="text-2xl font-bold mb-4">
          AI Symptom Checker
        </h1>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          <textarea
            placeholder="Enter patient symptoms..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full p-3 rounded bg-gray-700 mb-4"
            rows="4"
          />

          <button
            onClick={handleCheck}
            disabled={loading}
            className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
          >
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>

          {result && (
            <div className="mt-6 bg-gray-900 p-4 rounded">
              <h3 className="text-lg font-semibold text-purple-400 mb-2">
                AI Result
              </h3>
              <p className="text-gray-300 whitespace-pre-line">
                {result}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AI
