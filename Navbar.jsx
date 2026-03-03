import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Navbar = () => {
  const { user } = useContext(AuthContext)

  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">
        Welcome, {user?.name}
      </h1>

      <div className="bg-gray-800 px-4 py-2 rounded-lg text-sm">
        Role: <span className="text-blue-400">{user?.role}</span>
      </div>
    </div>
  )
}

export default Navbar