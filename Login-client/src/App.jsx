import Navbar from "./Components/Navbar"
import { Routes, Route } from 'react-router-dom'
import LoginPage from "./Pages/LoginPage"
import SignupPage from "./Pages/SignupPage"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />}/>
        <Route path="/signup" element={<SignupPage />}/>
      </Routes>
    </>
  )
}

export default App
