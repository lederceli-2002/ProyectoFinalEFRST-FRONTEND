import { useState } from 'react'
import LoginView from './views/LoginView.jsx'
import Dashboard from './views/Dashboard.jsx'

function App() {
  // Estado global para controlar si el usuario está logueado
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [usuarioLogueado, setUsuarioLogueado] = useState(null)

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    setIsLoggedIn(false)
    setUsuarioLogueado(null)
  }

  return (
    <>
      {isLoggedIn ? (
        // Si está logueado, muestra el panel interno pasándole el usuario y la función de salir
        <Dashboard usuario={usuarioLogueado} onLogout={handleLogout} />
      ) : (
        // Si no, muestra la pantalla de login con las funciones para cambiar el estado
        <LoginView onLoginSuccess={(user) => {
          setUsuarioLogueado(user)
          setIsLoggedIn(true)
        }} />
      )}
    </>
  )
}

export default App