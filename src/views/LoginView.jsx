import { useState } from 'react'

function LoginView({ onLoginSuccess }) {
  const [nombre, setNombre] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')

  const handleLoginSubmit = (e) => {
    e.preventDefault()

    if (!nombre.trim() || !contrasena.trim()) {
      setError('Por favor, ingresa tus credenciales')
      return
    }

    fetch('http://127.0.0.1:8000/api/usuario/')
      .then((res) => res.json())
      .then((usuarios) => {
        const encontrado = usuarios.find(
          (u) => u.nombre.toLowerCase() === nombre.toLowerCase() && u.estado === 'Activo'
        )

        if (encontrado) {
          setError('')
          onLoginSuccess(encontrado)
        } else {
          setError('Credenciales incorrectas o usuario inactivo')
        }
      })
      .catch(() => setError('Error al conectar con el servidor'))
  }

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      width: '100vw', 
      fontFamily: 'Arial, sans-serif', 
      backgroundColor: '#f3f4f6', 
      margin: 0, 
      padding: 0,
      overflow: 'hidden',
      position: 'relative',
      alignItems: 'center'
    }}>
      
      {/* SECCIÓN IZQUIERDA*/}
      <div style={{ 
        width: '65%', 
        height: '96vh', 
        marginLeft: '2vh',
        borderRadius: '24px', 
        color: 'white', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        padding: '80px',
        boxSizing: 'border-box',
        background: 'linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.75)), url("https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000") center/cover no-repeat',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
      }}>
        {/* Contenido de marca dentro de la imagen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
          <span style={{ fontSize: '32px', color: '#ffc107' }}></span>
          <div>
            <h1 style={{ fontSize: '32px', margin: 0, fontWeight: '800', letterSpacing: '1px' }}>FERRETERÍA</h1>
            <div style={{ fontSize: '14px', color: '#ffc107', fontWeight: 'bold', letterSpacing: '2px' }}>DEL NORTE</div>
          </div>
        </div>
        
        <div style={{ width: '60px', height: '4px', backgroundColor: '#ffc107', marginBottom: '25px' }}></div>
        
        <h2 style={{ fontSize: '20px', margin: '0 0 15px 0', fontWeight: '400', color: '#eee' }}>Sistema de Gestión</h2>
        <p style={{ fontSize: '15px', color: '#aaa', lineHeight: '1.6', maxWidth: '400px', margin: 0 }}>
          Bienvenido, inicia sesión para continuar administrando el inventario, ventas y usuarios.
        </p>
      </div>

      {/* LA CARD DE LOGIN SUPERPUESTA */}
      <div style={{ 
        position: 'absolute',
        right: '10%', 
        width: '450px', 
        backgroundColor: 'white', 
        padding: '50px 40px', 
        borderRadius: '20px', 
        boxShadow: '0 15px 35px rgba(0,0,0,0.12)', 
        zIndex: 10, 
        boxSizing: 'border-box'
      }}>
      
        {/* Mini Logo superior centralizado */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{ fontSize: '36px' }}>🔩</span>
          <h2 style={{ margin: '10px 0 5px 0', fontSize: '26px', color: '#1a1a1a', fontWeight: '700' }}>Iniciar Sesión</h2>
          <p style={{ margin: 0, color: '#777', fontSize: '14px' }}>Ingresa tus credenciales para acceder al sistema</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#f8d7da', color: '#721c24', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '13px', textAlign: 'center', fontWeight: '500' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLoginSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 'bold', color: '#444', letterSpacing: '0.5px' }}>Usuario</label>
            <input 
              type="text" 
              placeholder="Ingresa tu usuario (ej: Leder)" 
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', fontSize: '14px', backgroundColor: '#f9f9f9', transition: '0.2s' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 'bold', color: '#444', letterSpacing: '0.5px' }}>Contraseña</label>
            <input 
              type="password" 
              placeholder="Ingresa tu contraseña" 
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', fontSize: '14px', backgroundColor: '#f9f9f9' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', fontSize: '13px' }}>
            <label style={{ color: '#666', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
              <input type="checkbox" style={{ cursor: 'pointer' }} /> Recordarme
            </label>
            <span style={{ color: '#0056b3', cursor: 'pointer', textDecoration: 'none' }}>¿Olvidaste tu contraseña?</span>
          </div>

          <button type="submit" style={{ width: '100%', padding: '14px', background: '#ffc107', color: '#000', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(255,193,7,0.25)' }}>
            ➔ Iniciar Sesión
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '30px', color: '#aaa', fontSize: '11px' }}>
          Ferretería Del Norte © 2026 - Todos los derechos reservados.
        </div>
      </div>

    </div>
  )
}

export default LoginView