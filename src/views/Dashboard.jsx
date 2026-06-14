import { useEffect, useState } from 'react'

function Dashboard({ usuario, onLogout }) {
  const [usuarios, setUsuarios] = useState([])
  const [moduloActivo, setModuloActivo] = useState('Dashboard')
  const API_URL = 'http://127.0.0.1:8000/api/usuario/'

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error(err))
  }, [])

  // Paleta de colores 
  const colors = {
    bgDark: '#0b0c10',       // Fondo general ultra oscuro
    sidebarBg: '#121212',    // Fondo del menú lateral
    cardBg: '#1a1a1a',       // Fondo de las tarjetas y contenedores
    accentYellow: '#ffc107', // Amarillo corporativo de la Ferretería
    textMain: '#ffffff',     // Texto blanco principal
    textMuted: '#888888',    // Texto gris secundario
    greenSuccess: '#155724'  // Indicadores positivos
  }

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: colors.bgDark, color: colors.textMain, fontFamily: 'Arial, sans-serif', overflow: 'hidden', margin: 0, padding: 0 }}>
      
      {/* 1. SIDEBAR (MENÚ LATERAL) */}
      <div style={{ width: '260px', backgroundColor: colors.sidebarBg, display: 'flex', flexDirection: 'column', padding: '20px', borderRight: '1px solid #222' }}>
        {/* Logo / Marca */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', padding: '0 10px' }}>
          <span style={{ fontSize: '24px', color: colors.accentYellow }}>⚒️</span>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '16px', letterSpacing: '1px' }}>FERRETERÍA</div>
            <div style={{ fontSize: '11px', color: colors.accentYellow, fontWeight: 'bold' }}>SISTEMA DE GESTIÓN</div>
          </div>
        </div>

        {/* Opciones de Navegación */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {[
            { name: 'Dashboard', icon: '📊' },
            { name: 'Ventas', icon: '🛒' },
            { name: 'Productos', icon: '📦' },
            { name: 'Clientes', icon: '👥' },
            { name: 'Usuarios', icon: '👤' },
            { name: 'Configuración', icon: '⚙️' }
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => setModuloActivo(item.name)}
              style={{
                display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left', transition: '0.2s',
                backgroundColor: moduloActivo === item.name ? colors.accentYellow : 'transparent',
                color: moduloActivo === item.name ? '#000000' : colors.textMain
              }}
            >
              <span>{item.icon}</span> {item.name}
            </button>
          ))}
        </div>

        {/* Botón Salir */}
        <button 
          onClick={onLogout}
          style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '12px 15px', borderRadius: '8px', border: 'none', backgroundColor: '#dc3545', color: 'white', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left' }}
        >
           Cerrar Sesión
        </button>
      </div>

      {/* 2. ÁREA DE CONTENIDO PRINCIPAL */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        
        {/* TOP BAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid #222', backgroundColor: colors.sidebarBg }}>
          <input 
            type="text" 
            placeholder="🔍 Buscar productos, clientes, ventas..." 
            style={{ width: '300px', padding: '10px 15px', borderRadius: '20px', border: '1px solid #333', backgroundColor: colors.bgDark, color: 'white', fontSize: '13px' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ textAlign: 'right', fontSize: '13px', color: colors.textMuted }}>
              <div>{new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#222', padding: '5px 15px', borderRadius: '20px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: colors.accentYellow }}></div>
              <span style={{ fontSize: '13px', fontWeight: 'bold' }}>{usuario?.nombre || 'Administrador'}</span>
            </div>
          </div>
        </div>

        {/* DINAMIC VIEWPORT */}
        <div style={{ padding: '40px' }}>
          
          {moduloActivo === 'Dashboard' ? (
            <>
              {/* Saludo inicial */}
              <div style={{ marginBottom: '30px' }}>
                <h1 style={{ margin: '0 0 5px 0', fontSize: '28px' }}>¡Bienvenido de vuelta! 👋</h1>
                <p style={{ margin: 0, color: colors.textMuted, fontSize: '14px' }}>Aquí tienes un resumen del estado del negocio para hoy.</p>
              </div>

              {/* METRIC CARDS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                {[
                  { title: 'Ventas del día', value: 'S/. 3,450.00', trend: '+ 12.5%', icon: '🛒' },
                  { title: 'Productos en stock', value: '1,247', trend: '8.1% vs mes pasado', icon: '📦' },
                  { title: 'Clientes registrados', value: '532', trend: '+ 5.3%', icon: '👥' },
                  { title: 'Ganancias del día', value: 'S/. 980.00', trend: '+ 15.2%', icon: '💰' }
                ].map((card, i) => (
                  <div key={i} style={{ backgroundColor: colors.cardBg, padding: '20px', borderRadius: '12px', border: '1px solid #222', position: 'relative' }}>
                    <div style={{ fontSize: '24px', position: 'absolute', top: '20px', right: '20px' }}>{card.icon}</div>
                    <div style={{ fontSize: '13px', color: colors.textMuted, marginBottom: '8px', fontWeight: 'bold' }}>{card.title}</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{card.value}</div>
                    <div style={{ fontSize: '12px', color: '#4caf50', fontWeight: 'bold' }}>{card.trend}</div>
                  </div>
                ))}
              </div>

              {/* SECCIÓN INFERIOR: GRÁFICO  */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
                
                {/* Gráfico Analítico */}
                <div style={{ backgroundColor: colors.cardBg, padding: '25px', borderRadius: '12px', border: '1px solid #222' }}>
                  <h3 style={{ margin: '0 0 20px 0', fontSize: '16px' }}>Ventas de los últimos 7 días</h3>
                  <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 10px', borderBottom: '2px solid #333' }}>
                    {/*  barras de analítica */}
                    {[40, 55, 48, 70, 62, 85, 95].map((height, idx) => (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '35px' }}>
                        <div style={{ height: `${height}px`, width: '100%', backgroundColor: colors.accentYellow, borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
                        <span style={{ fontSize: '11px', color: colors.textMuted, marginTop: '8px' }}>{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'][idx]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Acciones Rápidas del Sistema */}
                <div style={{ backgroundColor: colors.cardBg, padding: '25px', borderRadius: '12px', border: '1px solid #222' }}>
                  <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', color: colors.accentYellow }}>Acciones rápidas</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button style={{ padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#222', color: 'white', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left' }}>➕ Nueva venta</button>
                    <button style={{ padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#222', color: 'white', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left' }}>📦 Nuevo producto</button>
                    <button style={{ padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#222', color: 'white', fontWeight: 'bold', cursor: 'pointer', textAlign: 'left' }}>👤 Registrar cliente</button>
                  </div>
                </div>

              </div>
            </>
          ) : moduloActivo === 'Usuarios' ? (
            /* RENDERIZACION DEL CRUD DE USUARIOS  */
            <div>
              <div style={{ marginBottom: '30px' }}>
                <h1 style={{ margin: '0 0 5px 0', fontSize: '28px' }}>Módulo de Usuarios</h1>
                <p style={{ margin: 0, color: colors.textMuted, fontSize: '14px' }}>Control de accesos y personal del sistema (Data en vivo desde FastAPI).</p>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: colors.cardBg, borderRadius: '8px', overflow: 'hidden', border: '1px solid #222' }}>
                <thead>
                  <tr style={{ background: '#222', textAlign: 'left' }}>
                    <th style={{ padding: '15px' }}>ID</th>
                    <th style={{ padding: '15px' }}>Nombre</th>
                    <th style={{ padding: '15px' }}>Apellido</th>
                    <th style={{ padding: '15px' }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.id} style={{ borderBottom: '1px solid #222' }}>
                      <td style={{ padding: '15px' }}>{u.id}</td>
                      <td style={{ padding: '15px' }}>{u.nombre}</td>
                      <td style={{ padding: '15px' }}>{u.apellido}</td>
                      <td style={{ padding: '15px' }}>
                        <span style={{ background: u.estado === 'Activo' ? '#d4edda' : '#f8d7da', padding: '4px 10px', borderRadius: '4px', color: u.estado === 'Activo' ? '#155724' : '#721c24', fontSize: '12px', fontWeight: 'bold' }}>
                          {u.estado}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* Vista genérica para los otros módulos  */
            <div style={{ textAlign: 'center', padding: '60px' }}>
              <h2>Módulo {moduloActivo}</h2>
              <p style={{ color: colors.textMuted }}>Este módulo se conectará con el backend en la siguiente fase del desarrollo según el modelado de clases.</p>
            </div>
          )}

        </div>
      </div>

    </div>
  )
}

export default Dashboard