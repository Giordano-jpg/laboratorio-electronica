import { useState } from 'react'
import { Modal, Pressable, ScrollView, Text, View, StyleSheet } from 'react-native'
import { SymbolView } from 'expo-symbols'
import { useApp } from '../context/AppContext'
import { fechaLarga, formatoHora, mayuscula, tramo } from '../utils/fechas'
import { turnosDelDia } from '../utils/turnos'
import { colores, estilos } from '../estilos'
import CalendarioLaboratorio from './CalendarioLaboratorio'
import { FilaHora } from './VistaDia'
import Pulsable from './Pulsable'

// Campo «Fecha y hora»: al pulsarlo se abre el calendario completo (mes, semana y día) en una ventana
// y se elige tocando la hora en el propio calendario, como en Google Calendar.
// - Con hora (mapa de puestos): se puede elegir cualquier hora, también una con clase. onCambiar(fecha, hora)
// - Con inicio y fin (turno): se elige la hora de inicio entre las que no tienen clase. onCambiar(fecha, inicio)
//   ignorarTurno: el turno que se está editando, para que sus propias horas cuenten como libres
export default function SelectorFecha({ fecha, hora, inicio, fin, ignorarTurno, onCambiar }) {
  const { datos } = useApp()
  const conTramo = inicio !== undefined
  const [abierto, setAbierto] = useState(false)
  // Fecha que se está mirando dentro del calendario (no cambia nada hasta tocar una hora)
  const [vistaFecha, setVistaFecha] = useState(fecha)

  const abrir = () => {
    setVistaFecha(fecha)
    setAbierto(true)
  }

  const elegir = (dia, h) => {
    onCambiar(dia, h)
    setAbierto(false)
  }

  // La hora (o las horas del turno) que está elegida ahora, para resaltarla en azul
  const elegida = (dia, h) => dia === fecha && (conTramo ? inicio <= h && h < fin : h === hora)

  const fila = (dia, h) =>
    elegida(dia, h) ? (
      <FilaHora color={colores.primario} fondo={colores.primarioClaro} onPress={() => elegir(dia, h)}>
        <Text style={styles.elegida}>{conTramo ? `Este turno: ${tramo(inicio, fin)}` : 'Hora elegida'}</Text>
      </FilaHora>
    ) : (
      <FilaHora onPress={() => elegir(dia, h)}>
        <Text style={styles.elegir}>Elegir las {formatoHora(h)}</Text>
      </FilaHora>
    )

  const textoCampo = `${mayuscula(fechaLarga(fecha))}, ${conTramo ? tramo(inicio, fin) : tramo(hora, hora + 1)}`

  return (
    <>
      <Pulsable style={[estilos.input, styles.campo]} onPress={abrir}>
        <SymbolView
          name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }}
          tintColor={colores.primario}
          size={20}
        />
        <Text style={estilos.texto}>{textoCampo}</Text>
      </Pulsable>

      {abierto && (
        <Modal transparent animationType="slide" onRequestClose={() => setAbierto(false)}>
          <View style={styles.fondo}>
            {/* Pulsar fuera del calendario lo cierra sin cambiar nada */}
            <Pressable style={StyleSheet.absoluteFill} onPress={() => setAbierto(false)} />
            <View style={styles.hoja}>
              <View style={styles.cabecera}>
                <Text style={estilos.titulo}>Elige el día y la hora</Text>
                <Pulsable onPress={() => setAbierto(false)} hitSlop={8}>
                  <Text style={styles.cerrar}>Cerrar</Text>
                </Pulsable>
              </View>
              <ScrollView contentContainerStyle={styles.contenido}>
                <CalendarioLaboratorio
                  fecha={vistaFecha}
                  onCambiarFecha={setVistaFecha}
                  vistaInicial="Día"
                  marcas={(dia) =>
                    turnosDelDia(datos.turnos, dia)
                      .filter((t) => t.id !== ignorarTurno)
                      .map(() => colores.primario)
                  }
                  celda={(dia, h) => ({
                    fondo: elegida(dia, h) ? colores.primarioClaro : undefined,
                    onPress: () => elegir(dia, h),
                  })}
                  fila={fila}
                  ignorarTurno={ignorarTurno}
                  // En el mapa de puestos también se puede elegir una hora con clase
                  onAbrirTurno={conTramo ? undefined : (turno) => elegir(turno.fecha, turno.inicio)}
                />
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  campo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  hoja: {
    backgroundColor: colores.fondo,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '92%',
  },
  cabecera: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingBottom: 8 },
  cerrar: { color: colores.primario, fontWeight: '600' },
  contenido: { padding: 16, paddingTop: 0, paddingBottom: 32 },
  elegida: { color: colores.primario, fontWeight: '600' },
  elegir: { color: colores.primario },
})
