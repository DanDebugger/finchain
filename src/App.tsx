import { useState, useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { ErrorBoundary } from "./components/ui/ErrorBoundary"
import { Loading } from "./pages/Loading"
import { Landing } from "./pages/Landing"
import { Login } from "./pages/auth/Login"
import { Register } from "./pages/auth/Register"
import { Dashboard } from "./pages/Dashboard"
import { Profile } from "./pages/Profile"

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/loading" element={<Loading />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
    </ErrorBoundary>
  )
}

export default App
