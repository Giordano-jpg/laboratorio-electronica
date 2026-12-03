import { Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'

export default function Puestos() {
  const { rol, datos } = useApp()

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Puestos de trabajo</Text>
      <Text>Rol actual: {rol}</Text>
      <Text>Puestos: {datos.puestos.length}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  titulo: { fontSize: 22, fontWeight: 'bold' },
})
