import { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { DATOS_INICIALES } from '../data/datosIniciales'

const CLAVE = 'laboratorio-datos'

const AppContext = createContext()

// Hook personalizado para usar el contexto desde cualquier pantalla
export const useApp = () => useContext(AppContext)

export const AppProvider = ({ children }) => {
  const [rol, setRol] = useState('alumno')
  const [usuario, setUsuario] = useState('Alumno 1')
  const [datos, setDatos] = useState(DATOS_INICIALES)
  const [loaded, setLoaded] = useState(false)

  // Al iniciar, se cargan los datos guardados (AsyncStorage es asíncrono, por eso el then)
  useEffect(() => {
    AsyncStorage.getItem(CLAVE)
      .then((guardado) => {
        if (guardado) {
          const parsed = JSON.parse(guardado)
          setRol(parsed.rol)
          if (parsed.usuario) setUsuario(parsed.usuario)
          // Se completan con los valores iniciales por si se guardaron con una versión anterior
          setDatos({ ...DATOS_INICIALES, ...parsed.datos })
        }
      })
      .finally(() => setLoaded(true))
  }, [])

  // Cada vez que cambian, se guardan (solo cuando ya se han cargado)
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(CLAVE, JSON.stringify({ rol, usuario, datos }))
  }, [rol, usuario, datos, loaded])

  // Cambia una lista de datos: actualizar('turnos', (turnos) => [...turnos, nuevo])
  const actualizar = (clave, funcion) => {
    setDatos((prev) => ({ ...prev, [clave]: funcion(prev[clave]) }))
  }

  // Vuelve a los datos de ejemplo (útil antes de una demostración)
  const restablecer = () => setDatos(DATOS_INICIALES)

  const value = { rol, setRol, usuario, setUsuario, datos, actualizar, restablecer }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
