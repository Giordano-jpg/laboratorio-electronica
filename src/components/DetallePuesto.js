import { useState } from 'react'
import { Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { NOMBRE_ROL } from '../data/datosIniciales'
import { estadoPuesto, reservasSinPuesto, turnoEn } from '../utils/puestos'
import { estilos } from '../estilos'
import HojaModal from './HojaModal'
import Pulsable from './Pulsable'
import { nuevoId } from '../utils/id'

export default function DetallePuesto({ puesto, dia, franja, onCerrar }) {
  const { rol, usuario, datos, actualizar } = useApp()
  const [descripcion, setDescripcion] = useState('')
  const [error, setError] = useState('')
  const [enviada, setEnviada] = useState(false)

  const esAdmin = rol === 'admin'
  const actual = estadoPuesto(datos, puesto, dia, franja)
  const turno = turnoEn(datos, dia, franja)
  const pendientes = reservasSinPuesto(datos, dia, franja)

  // tipo: 'turno' o 'reserva'; refId: id del turno o de la reserva
  const asignar = (tipo, refId) => {
    const nueva = { id: nuevoId(), puestoId: puesto.id, tipo, refId }
    actualizar('asignaciones', (lista) => [...lista, nueva])
    onCerrar()
  }

  const liberar = () => {
    actualizar('asignaciones', (lista) => lista.filter((a) => a.id !== actual.asignacion.id))
    onCerrar()
  }

  const notificar = () => {
    if (!descripcion.trim()) {
      setError('Describe el problema')
      return
    }
    const incidencia = {
      id: nuevoId(),
      puestoId: puesto.id,
      descripcion: descripcion.trim(),
      autor: rol === 'alumno' ? usuario : NOMBRE_ROL[rol],
      fecha: new Date().toLocaleDateString('es-ES'),
    }
    actualizar('incidencias', (lista) => [...lista, incidencia])
    setDescripcion('')
    setError('')
    setEnviada(true)
  }

  return (
    <HojaModal onCerrar={onCerrar}>
      <Text style={estilos.titulo}>{puesto.nombre}</Text>
      <Text style={estilos.texto}>
        {dia}, {franja}: {actual.estado}
        {actual.detalle ? ` (${actual.detalle})` : ''}
      </Text>

      {esAdmin && (
        <View style={styles.bloque}>
          <Text style={estilos.titulo}>Asignación</Text>
          {actual.estado === 'averiado' && (
            <Text style={estilos.suave}>Puesto cerrado hasta que se resuelva su parte de reparación.</Text>
          )}
          {actual.estado === 'libre' && !turno && pendientes.length === 0 && (
            <Text style={estilos.suave}>No hay clase ni reservas pendientes de puesto en esta franja.</Text>
          )}
          {actual.estado === 'libre' && turno && (
            <Pulsable style={estilos.boton} onPress={() => asignar('turno', turno.id)}>
              <Text style={estilos.botonTexto}>Asignar al turno de {turno.asignatura}</Text>
            </Pulsable>
          )}
          {actual.estado === 'libre' &&
            pendientes.map((r) => (
              <Pulsable key={r.id} style={estilos.boton} onPress={() => asignar('reserva', r.id)}>
                <Text style={estilos.botonTexto}>Asignar a la reserva de {r.alumno}</Text>
              </Pulsable>
            ))}
          {(actual.estado === 'ocupado' || actual.estado === 'reservado') && (
            <Pulsable style={estilos.botonSecundario} onPress={liberar}>
              <Text style={estilos.botonSecundarioTexto}>Liberar puesto</Text>
            </Pulsable>
          )}
        </View>
      )}

      <View style={styles.bloque}>
        <Text style={estilos.titulo}>Notificar incidencia</Text>
        {/* tras enviar se quita el formulario: así una doble pulsación no la duplica */}
        {enviada ? (
          <Text style={estilos.suave}>Incidencia enviada. El administrador abrirá el parte.</Text>
        ) : (
          <>
            <TextInput
              style={estilos.input}
              value={descripcion}
              onChangeText={setDescripcion}
              placeholder="Qué le pasa al puesto"
              multiline
            />
            {error ? <Text style={estilos.error}>{error}</Text> : null}
            <Pulsable style={estilos.boton} onPress={notificar}>
              <Text style={estilos.botonTexto}>Enviar incidencia</Text>
            </Pulsable>
          </>
        )}
      </View>

      <Pulsable style={estilos.botonSecundario} onPress={onCerrar}>
        <Text style={estilos.botonSecundarioTexto}>Cerrar</Text>
      </Pulsable>
    </HojaModal>
  )
}

const styles = StyleSheet.create({
  bloque: { gap: 8, marginTop: 8 },
})
