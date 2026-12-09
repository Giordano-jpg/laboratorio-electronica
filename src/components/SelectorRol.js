import { Text, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { NOMBRE_ROL, ROLES } from '../data/datosIniciales'
import Pulsable from './Pulsable'

// Botón de la cabecera: cada pulsación pasa al siguiente rol
export default function SelectorRol() {
  const { rol, setRol } = useApp()

  const siguiente = () => {
    setRol(ROLES[(ROLES.indexOf(rol) + 1) % ROLES.length])
  }

  return (
    <Pulsable onPress={siguiente} style={styles.boton} hitSlop={8}>
      <Text style={styles.texto}>Rol: {NOMBRE_ROL[rol]}</Text>
    </Pulsable>
  )
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#e6f0ff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 12,
  },
  texto: { color: '#0b5ed7', fontWeight: '600' },
})
