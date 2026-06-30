import { Outlet } from "react-router"
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-black text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App