import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Dashboard = () => {
  const { user } = useContext(AuthContext)

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />

      <div className="flex-1 p-6 overflow-auto">
        <Navbar />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">
              Your Role
            </h3>
            <p className="text-blue-400 text-xl">
              {user?.role}
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">
              System Status
            </h3>
            <p className="text-green-400">
              Active
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2">
              AI Assistant
            </h3>
            <p className="text-purple-400">
              Enabled
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard