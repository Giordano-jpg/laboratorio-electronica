import { Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'

export default function Turnos() {
  const { rol, datos } = useApp()

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Turnos de clase</Text>
      <Text>Rol actual: {rol}</Text>
      <Text>Turnos: {datos.turnos.length}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  titulo: { fontSize: 22, fontWeight: 'bold' },
})
