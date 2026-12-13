import { Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { HORA_APERTURA, HORA_CIERRE } from '../data/datosIniciales'
import { diaDelMes, diaSemana, diasDeLaSemana, formatoHora, hoy, INICIALES_DIAS } from '../utils/fechas'
import { filasDelDia } from '../utils/turnos'
import { colores, estilos } from '../estilos'
import BloqueTurno from './BloqueTurno'
import Pulsable from './Pulsable'

const ALTO = 44
const HORAS = Array.from({ length: HORA_CIERRE - HORA_APERTURA }, (_, i) => HORA_APERTURA + i)

// Vista de semana (de lunes a viernes): una columna por día con las clases y las horas sin clase.
// celda(dia, hora) dice cómo se ve una hora sin clase: { fondo, texto, colorTexto, onPress }.
// Si no trae onPress, pulsarla abre ese día. Las clases sin onAbrirTurno también abren el día.
export default function VistaSemana({ fecha, celda, apagarClases, ignorarTurno, onAbrirTurno, onAbrirDia }) {
  const { datos } = useApp()
  const turnos = datos.turnos.filter((t) => t.id !== ignorarTurno)
  const hoyTexto = hoy()

  return (
    <View style={[estilos.tarjeta, styles.caja]}>
      <View style={styles.fila}>
        <View style={styles.horas} />
        {diasDeLaSemana(fecha).map((dia) => (
          <Pulsable key={dia} style={styles.cabeceraDia} onPress={() => onAbrirDia(dia)}>
            <Text style={styles.inicial}>{INICIALES_DIAS[diaSemana(dia)]}</Text>
            <View style={[styles.numero, dia === hoyTexto && styles.numeroHoy]}>
              <Text style={[estilos.texto, dia === hoyTexto && styles.textoHoy]}>{diaDelMes(dia)}</Text>
            </View>
          </Pulsable>
        ))}
      </View>

      <View style={styles.fila}>
        <View style={styles.horas}>
          {HORAS.map((hora) => (
            <Text key={hora} style={styles.hora}>
              {formatoHora(hora)}
            </Text>
          ))}
        </View>
        {diasDeLaSemana(fecha).map((dia) => (
          <View key={dia} style={styles.columna}>
            {filasDelDia(turnos, dia).map((fila) => {
              if (fila.turno) {
                return (
                  <BloqueTurno
                    key={fila.turno.id}
                    turno={fila.turno}
                    desde={fila.desde}
                    hasta={fila.hasta}
                    alto={ALTO}
                    compacto
                    apagado={apagarClases}
                    onPress={() => (onAbrirTurno ? onAbrirTurno(fila.turno) : onAbrirDia(dia))}
                  />
                )
              }
              const { fondo, texto, colorTexto, onPress } = celda(dia, fila.hora)
              return (
                <Pulsable
                  key={fila.hora}
                  onPress={onPress ?? (() => onAbrirDia(dia))}
                  style={[styles.celda, fondo && { backgroundColor: fondo }]}
                >
                  {texto ? <Text style={[styles.textoCelda, { color: colorTexto }]}>{texto}</Text> : null}
                </Pulsable>
              )
            })}
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  caja: { paddingHorizontal: 6 },
  fila: { flexDirection: 'row' },
  horas: { width: 38 },
  hora: { height: ALTO, fontSize: 10, color: colores.suave, paddingTop: 2 },
  cabeceraDia: { flex: 1, alignItems: 'center', paddingBottom: 6, gap: 2 },
  inicial: { fontSize: 12, color: colores.suave, fontWeight: '600' },
  numero: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  numeroHoy: { backgroundColor: colores.primario },
  textoHoy: { color: '#fff', fontWeight: 'bold' },
  columna: { flex: 1 },
  celda: {
    height: ALTO - 2,
    marginBottom: 2,
    marginHorizontal: 1,
    borderRadius: 4,
    borderTopWidth: 1,
    borderTopColor: colores.borde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoCelda: { fontSize: 11, fontWeight: '600' },
})
