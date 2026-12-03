import { Pressable, Text, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { ROLES } from '../data/datosIniciales'

// Botón de la cabecera: cada pulsación pasa al siguiente rol
export default function SelectorRol() {
  const { rol, setRol } = useApp()

  const siguiente = () => {
    setRol(ROLES[(ROLES.indexOf(rol) + 1) % ROLES.length])
  }

  return (
    <Pressable onPress={siguiente} style={styles.boton}>
      <Text style={styles.texto}>Rol: {rol}</Text>
    </Pressable>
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
