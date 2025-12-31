import ParkingProvider from "./contexts/ParkingContext"
import ParkingDashboard from "./pages/ParkingDashboard"
import "./App.css"
const App = () => {
  return (
    <ParkingProvider>
      <ParkingDashboard />
    </ParkingProvider>
  )
}

export default App