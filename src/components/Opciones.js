import { Text, View, StyleSheet } from 'react-native'
import { colores } from '../estilos'
import Pulsable from './Pulsable'

// Fila de botones para elegir un valor entre varios (como un select)
export default function Opciones({ opciones, valor, onCambiar }) {
  return (
    <View style={styles.fila}>
      {opciones.map((opcion) => (
        <Pulsable
          key={opcion}
          onPress={() => onCambiar(opcion)}
          style={[styles.chip, opcion === valor && styles.chipActivo]}
        >
          <Text style={[styles.texto, opcion === valor && styles.textoActivo]}>{opcion}</Text>
        </Pulsable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colores.tarjeta,
  },
  chipActivo: { backgroundColor: colores.primarioClaro, borderColor: colores.primario },
  texto: { color: colores.texto },
  textoActivo: { color: colores.primario, fontWeight: '600' },
})
