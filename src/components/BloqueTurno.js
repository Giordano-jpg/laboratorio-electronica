import { Text, StyleSheet } from 'react-native'
import { tramo } from '../utils/fechas'
import { colores } from '../estilos'
import Pulsable from './Pulsable'

// Una clase dentro del calendario, como un evento de Google Calendar: un bloque de color
// que ocupa tantas filas como horas dura.
// compacto: versión estrecha de la semana; apagado: en gris (en Acceso libre, donde no se puede reservar)
export default function BloqueTurno({ turno, desde, hasta, alto, compacto, apagado, onPress }) {
  const texto = apagado ? colores.suave : '#fff'

  return (
    <Pulsable
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.bloque,
        compacto && styles.compacto,
        { height: (hasta - desde) * alto - 2, backgroundColor: apagado ? '#e4e7eb' : colores.primario },
      ]}
    >
      <Text style={[styles.titulo, compacto && styles.pequeno, { color: texto }]} numberOfLines={compacto ? 2 : 1}>
        {turno.asignatura}
      </Text>
      {compacto ? (
        <Text style={[styles.pequeno, { color: texto }]} numberOfLines={1}>
          Gr. {turno.grupo}
        </Text>
      ) : (
        <Text style={{ color: texto }} numberOfLines={1}>
          {tramo(turno.inicio, turno.fin)} · {turno.profesor} · Grupo {turno.grupo}
        </Text>
      )}
    </Pulsable>
  )
}

const styles = StyleSheet.create({
  bloque: { borderRadius: 6, paddingVertical: 4, paddingHorizontal: 8, marginBottom: 2, overflow: 'hidden' },
  compacto: { paddingHorizontal: 3, marginHorizontal: 1, borderRadius: 4 },
  titulo: { fontWeight: '600' },
  pequeno: { fontSize: 10 },
})
