import { useState } from 'react'
import { Text, View, StyleSheet } from 'react-native'
import {
  fechaLarga, hoy, laborableDesde, mayuscula, mesYAnio, otroDiaLaborable, semanaDe, sumarDias, sumarMeses,
} from '../utils/fechas'
import { colores } from '../estilos'
import Flecha from './Flecha'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import VistaDia from './VistaDia'
import VistaMes from './VistaMes'
import VistaSemana from './VistaSemana'

const VISTAS = ['Mes', 'Semana', 'Día']

// Calendario del laboratorio, como el de Google Calendar: por mes, semana o día, con flechas para
// avanzar o retroceder y «Hoy» para volver. Lo usan Turnos y Acceso libre; cada pantalla decide
// qué se ve en las horas sin clase (marcas, celda y fila) y qué pasa al pulsar una clase.
export default function CalendarioLaboratorio({
  fecha, onCambiarFecha, vistaInicial = 'Semana', marcas, celda, fila, apagarClases, ignorarTurno, onAbrirTurno,
}) {
  const [vista, setVista] = useState(vistaInicial)

  let titulo = fechaLarga(fecha)
  if (vista === 'Mes') titulo = mesYAnio(fecha)
  if (vista === 'Semana') titulo = semanaDe(fecha)

  const mover = (paso) => {
    if (vista === 'Mes') onCambiarFecha(sumarMeses(fecha, paso))
    else if (vista === 'Semana') onCambiarFecha(sumarDias(fecha, 7 * paso))
    else onCambiarFecha(otroDiaLaborable(fecha, paso))
  }

  const cambiarVista = (nueva) => {
    setVista(nueva)
    // En Semana y Día la fecha tiene que ser de lunes a viernes (al cambiar de mes queda el día 1)
    if (nueva !== 'Mes') onCambiarFecha(laborableDesde(fecha))
  }

  const abrirDia = (dia) => {
    onCambiarFecha(dia)
    setVista('Día')
  }

  return (
    <View style={styles.caja}>
      <Opciones opciones={VISTAS} valor={vista} onCambiar={cambiarVista} />

      <View style={styles.navegacion}>
        <Flecha direccion={-1} onPress={() => mover(-1)} />
        <Text style={styles.titulo} numberOfLines={1}>
          {mayuscula(titulo)}
        </Text>
        <Flecha direccion={1} onPress={() => mover(1)} />
        <Pulsable style={styles.hoy} onPress={() => onCambiarFecha(laborableDesde(hoy()))}>
          <Text style={styles.hoyTexto}>Hoy</Text>
        </Pulsable>
      </View>

      {vista === 'Mes' && <VistaMes fecha={fecha} marcas={marcas} onAbrirDia={abrirDia} />}
      {vista === 'Semana' && (
        <VistaSemana
          fecha={fecha}
          celda={celda}
          apagarClases={apagarClases}
          ignorarTurno={ignorarTurno}
          onAbrirTurno={onAbrirTurno}
          onAbrirDia={abrirDia}
        />
      )}
      {vista === 'Día' && (
        <VistaDia
          fecha={fecha}
          fila={(hora) => fila(fecha, hora)}
          apagarClases={apagarClases}
          ignorarTurno={ignorarTurno}
          onAbrirTurno={onAbrirTurno}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  caja: { gap: 10 },
  navegacion: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titulo: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '600', color: colores.texto },
  hoy: { borderWidth: 1, borderColor: colores.primario, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
  hoyTexto: { color: colores.primario, fontWeight: '600' },
})
