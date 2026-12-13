import { Text, StyleSheet } from 'react-native'
import { colores } from '../estilos'
import Pulsable from './Pulsable'

// Botón redondo para ir atrás (direccion -1) o adelante (1)
export default function Flecha({ direccion, onPress }) {
  return (
    <Pulsable
      onPress={onPress}
      hitSlop={6}
      style={styles.boton}
      accessibilityLabel={direccion < 0 ? 'Anterior' : 'Siguiente'}
    >
      <Text style={styles.texto}>{direccion < 0 ? '‹' : '›'}</Text>
    </Pulsable>
  )
}

const styles = StyleSheet.create({
  boton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: { fontSize: 24, lineHeight: 26, color: colores.primario, fontWeight: '600' },
})
