import { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { DATOS_INICIALES, USUARIOS } from '../data/datosIniciales'

// Los turnos y las reservas tienen fecha y hora: lo guardado con la versión anterior (día de la semana y franja) no sirve
const CLAVE = 'laboratorio-datos-fechas'

const AppContext = createContext()

// Hook personalizado para usar el contexto desde cualquier pantalla
export const useApp = () => useContext(AppContext)

export const AppProvider = ({ children }) => {
  // Usuario con el que se está usando la app; su rol decide qué puede hacer
  const [usuarioId, setUsuarioId] = useState('u5')
  const [datos, setDatos] = useState(DATOS_INICIALES)
  const [loaded, setLoaded] = useState(false)

  // Al iniciar, se cargan los datos guardados (AsyncStorage es asíncrono, por eso el then)
  useEffect(() => {
    AsyncStorage.getItem(CLAVE)
      .then((guardado) => {
        if (guardado) {
          const parsed = JSON.parse(guardado)
          if (USUARIOS.some((u) => u.id === parsed.usuarioId)) setUsuarioId(parsed.usuarioId)
          // Se completan con los valores iniciales por si se guardaron con una versión anterior
          setDatos({ ...DATOS_INICIALES, ...parsed.datos })
        }
      })
      .finally(() => setLoaded(true))
  }, [])

  // Cada vez que cambian, se guardan (solo cuando ya se han cargado)
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(CLAVE, JSON.stringify({ usuarioId, datos }))
  }, [usuarioId, datos, loaded])

  // Cambia una lista de datos: actualizar('turnos', (turnos) => [...turnos, nuevo])
  const actualizar = (clave, funcion) => {
    setDatos((prev) => ({ ...prev, [clave]: funcion(prev[clave]) }))
  }

  // Vuelve a los datos de ejemplo (útil antes de una demostración)
  const restablecer = () => setDatos(DATOS_INICIALES)

  const usuario = USUARIOS.find((u) => u.id === usuarioId)
  const value = { usuario, rol: usuario.rol, cambiarUsuario: setUsuarioId, datos, actualizar, restablecer }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
