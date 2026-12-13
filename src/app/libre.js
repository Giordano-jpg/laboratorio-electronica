import { useState } from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { AFORO_MAXIMO } from '../data/datosIniciales'
import { plazasOcupadas, reservaDe } from '../utils/reservas'
import { turnoA, turnosDelDia } from '../utils/turnos'
import { fechaLarga, hoy, laborableDesde, mayuscula, tramo } from '../utils/fechas'
import { colores, estilos } from '../estilos'
import CalendarioLaboratorio from '../components/CalendarioLaboratorio'
import { FilaHora } from '../components/VistaDia'
import { ESTADOS } from '../components/PlanoLaboratorio'
import Pulsable from '../components/Pulsable'
import { nuevoId } from '../utils/id'

export default function AccesoLibre() {
  const { rol, usuario, datos, actualizar } = useApp()
  const [fecha, setFecha] = useState(laborableDesde(hoy()))

  const esAlumno = rol === 'alumno'
  // Las reservas van a nombre del alumno con el que se ha entrado (botón de la cabecera)
  const nombre = usuario.nombre

  const reservar = (dia, hora) => {
    // El aforo y la clase se comprueban aquí además de no mostrar el botón
    if (plazasOcupadas(datos.reservas, dia, hora) >= AFORO_MAXIMO || turnoA(datos.turnos, dia, hora)) return
    const nueva = { id: nuevoId(), fecha: dia, hora, alumno: nombre }
    actualizar('reservas', (reservas) => [...reservas, nueva])
  }

  // Nombre del puesto que el administrador ha asignado a una reserva (si lo hay)
  const puestoDe = (reserva) => {
    const asignacion = datos.asignaciones.find((a) => a.tipo === 'reserva' && a.refId === reserva.id)
    return datos.puestos.find((p) => p.id === asignacion?.puestoId)?.nombre
  }

  const cancelar = (reserva) => {
    actualizar('reservas', (reservas) => reservas.filter((r) => r.id !== reserva.id))
    actualizar('asignaciones', (lista) => lista.filter((a) => a.refId !== reserva.id))
  }

  // Cómo está una hora sin clase: plazas ocupadas, si está completa y si es del alumno
  const estado = (dia, hora) => {
    const ocupadas = plazasOcupadas(datos.reservas, dia, hora)
    return { ocupadas, completo: ocupadas >= AFORO_MAXIMO, mia: esAlumno && reservaDe(datos.reservas, dia, hora, nombre) }
  }

  // Vista de mes: una raya gris por cada clase y una naranja si el alumno tiene reserva ese día
  const marcas = (dia) => [
    ...turnosDelDia(datos.turnos, dia).map(() => colores.borde),
    ...(esAlumno && datos.reservas.some((r) => r.fecha === dia && r.alumno === nombre) ? [ESTADOS.reservado.color] : []),
  ]

  // Vista de semana: verde si hay plazas, naranja si es tu reserva
  const celda = (dia, hora) => {
    const { ocupadas, completo, mia } = estado(dia, hora)
    if (mia) return { fondo: ESTADOS.reservado.fondo, texto: 'Tú', colorTexto: ESTADOS.reservado.color }
    return {
      fondo: ESTADOS.libre.fondo,
      texto: ocupadas > 0 ? `${ocupadas}/${AFORO_MAXIMO}` : '',
      colorTexto: completo ? colores.peligro : ESTADOS.libre.color,
    }
  }

  // Vista de día: cada hora sin clase con sus plazas y el botón para reservar o cancelar
  const fila = (dia, hora) => {
    const { ocupadas, completo, mia } = estado(dia, hora)
    const color = mia ? ESTADOS.reservado : ESTADOS.libre
    const puesto = mia && puestoDe(mia)
    return (
      <FilaHora color={color.color} fondo={color.fondo}>
        <View style={styles.datos}>
          <Text style={[styles.titulo, { color: color.color }]}>{mia ? 'Tu reserva' : 'Acceso libre'}</Text>
          <Text style={completo && !mia ? estilos.error : estilos.suave} numberOfLines={1}>
            {completo ? 'Completo' : `${ocupadas}/${AFORO_MAXIMO} plazas ocupadas`}
            {puesto ? ` · ${puesto}` : ''}
          </Text>
        </View>
        {esAlumno &&
          (mia ? (
            <Pulsable style={styles.cancelar} onPress={() => cancelar(mia)}>
              <Text style={estilos.botonPeligroTexto}>Cancelar</Text>
            </Pulsable>
          ) : (
            <Pulsable
              style={[styles.reservar, completo && styles.desactivado]}
              disabled={completo}
              onPress={() => reservar(dia, hora)}
            >
              <Text style={estilos.botonTexto}>Reservar</Text>
            </Pulsable>
          ))}
      </FilaHora>
    )
  }

  // Reservas del alumno, por fecha y hora
  const misReservas = esAlumno
    ? datos.reservas
        .filter((r) => r.alumno === nombre)
        .sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora - b.hora)
    : []

  return (
    <View style={estilos.pantalla}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.suave}>
          Horas sin clase (en verde). Aforo máximo: {AFORO_MAXIMO} plazas por hora.
        </Text>
        {!esAlumno && <Text style={estilos.suave}>Solo los alumnos pueden reservar plaza.</Text>}

        <CalendarioLaboratorio
          fecha={fecha}
          onCambiarFecha={setFecha}
          vistaInicial="Día"
          marcas={marcas}
          celda={celda}
          fila={fila}
          apagarClases
        />

        {esAlumno && (
          <>
            <Text style={[estilos.titulo, styles.tusReservas]}>Tus reservas</Text>
            {misReservas.length === 0 ? (
              <Text style={estilos.suave}>Todavía no tienes reservas.</Text>
            ) : (
              misReservas.map((reserva) => (
                <View key={reserva.id} style={[estilos.tarjeta, styles.reserva]}>
                  <View style={styles.datos}>
                    <Text style={styles.hora}>{tramo(reserva.hora, reserva.hora + 1)}</Text>
                    <Text style={estilos.texto}>{mayuscula(fechaLarga(reserva.fecha))}</Text>
                    {puestoDe(reserva) && <Text style={estilos.suave}>Puesto asignado: {puestoDe(reserva)}</Text>}
                  </View>
                  <Pulsable style={styles.cancelar} onPress={() => cancelar(reserva)}>
                    <Text style={estilos.botonPeligroTexto}>Cancelar</Text>
                  </Pulsable>
                </View>
              ))
            )}
          </>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  datos: { flex: 1 },
  titulo: { fontWeight: '600' },
  tusReservas: { marginTop: 12 },
  reserva: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hora: { color: colores.primario, fontWeight: '600' },
  reservar: { backgroundColor: colores.primario, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  cancelar: { borderWidth: 1, borderColor: colores.peligro, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  desactivado: { opacity: 0.4 },
})
