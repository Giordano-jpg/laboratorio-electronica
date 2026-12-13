import { Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { formatoHora } from '../utils/fechas'
import { filasDelDia } from '../utils/turnos'
import { colores } from '../estilos'
import BloqueTurno from './BloqueTurno'
import Pulsable from './Pulsable'

const ALTO = 64

// Vista de día: la columna de horas y, al lado, las clases como bloques y cada hora sin clase
// como una fila, cuyo contenido pone la pantalla con fila(hora) (por ejemplo, el botón «Reservar»)
export default function VistaDia({ fecha, fila, apagarClases, ignorarTurno, onAbrirTurno }) {
  const { datos } = useApp()
  // ignorarTurno: el turno que se está editando no cuenta como clase (sus horas se pueden elegir)
  const turnos = datos.turnos.filter((t) => t.id !== ignorarTurno)

  return (
    <View style={styles.rejilla}>
      {filasDelDia(turnos, fecha).map((f) => (
        <View key={f.turno ? f.turno.id : f.hora} style={styles.fila}>
          <View style={styles.horas}>
            {Array.from({ length: f.turno ? f.hasta - f.desde : 1 }, (_, i) => (
              <Text key={i} style={styles.hora}>
                {formatoHora((f.turno ? f.desde : f.hora) + i)}
              </Text>
            ))}
          </View>
          <View style={styles.columna}>
            {f.turno ? (
              <BloqueTurno
                turno={f.turno}
                desde={f.desde}
                hasta={f.hasta}
                alto={ALTO}
                apagado={apagarClases}
                onPress={onAbrirTurno ? () => onAbrirTurno(f.turno) : undefined}
              />
            ) : (
              fila(f.hora)
            )}
          </View>
        </View>
      ))}
    </View>
  )
}

// Una hora sin clase dentro de la vista de día: una casilla con borde fino.
// color y fondo: los del estado (libre, tu reserva...)
export function FilaHora({ color = colores.borde, fondo = colores.tarjeta, onPress, children }) {
  return (
    <Pulsable
      onPress={onPress}
      disabled={!onPress}
      style={[styles.libre, { borderColor: color, backgroundColor: fondo }]}
    >
      {children}
    </Pulsable>
  )
}

const styles = StyleSheet.create({
  rejilla: { gap: 0 },
  fila: { flexDirection: 'row' },
  horas: { width: 46 },
  hora: { height: ALTO, fontSize: 12, color: colores.suave, paddingTop: 4 },
  columna: { flex: 1 },
  libre: {
    height: ALTO - 2,
    marginBottom: 2,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
})
