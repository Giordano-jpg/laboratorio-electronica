import { useState } from 'react'
import { Modal, Pressable, ScrollView, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { estadoPuesto, reservasSinPuesto, turnoEn } from '../utils/puestos'
import { colores, estilos } from '../estilos'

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
    const nueva = { id: Date.now().toString(), puestoId: puesto.id, tipo, refId }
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
      id: Date.now().toString(),
      puestoId: puesto.id,
      descripcion: descripcion.trim(),
      autor: rol === 'alumno' ? usuario : rol,
      fecha: new Date().toLocaleDateString('es-ES'),
    }
    actualizar('incidencias', (lista) => [...lista, incidencia])
    setDescripcion('')
    setError('')
    setEnviada(true)
  }

  return (
    <Modal animationType="slide" transparent onRequestClose={onCerrar}>
      <View style={styles.fondo}>
        <ScrollView style={styles.hoja} contentContainerStyle={styles.contenido}>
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
                <Pressable style={estilos.boton} onPress={() => asignar('turno', turno.id)}>
                  <Text style={estilos.botonTexto}>Asignar al turno de {turno.asignatura}</Text>
                </Pressable>
              )}
              {actual.estado === 'libre' &&
                pendientes.map((r) => (
                  <Pressable key={r.id} style={estilos.boton} onPress={() => asignar('reserva', r.id)}>
                    <Text style={estilos.botonTexto}>Asignar a la reserva de {r.alumno}</Text>
                  </Pressable>
                ))}
              {(actual.estado === 'ocupado' || actual.estado === 'reservado') && (
                <Pressable style={estilos.botonSecundario} onPress={liberar}>
                  <Text style={estilos.botonSecundarioTexto}>Liberar puesto</Text>
                </Pressable>
              )}
            </View>
          )}

          <View style={styles.bloque}>
            <Text style={estilos.titulo}>Notificar incidencia</Text>
            <TextInput
              style={estilos.input}
              value={descripcion}
              onChangeText={setDescripcion}
              placeholder="Qué le pasa al puesto"
              multiline
            />
            {error ? <Text style={estilos.error}>{error}</Text> : null}
            {enviada ? <Text style={estilos.suave}>Incidencia enviada. El administrador abrirá el parte.</Text> : null}
            <Pressable style={estilos.boton} onPress={notificar}>
              <Text style={estilos.botonTexto}>Enviar incidencia</Text>
            </Pressable>
          </View>

          <Pressable style={estilos.botonSecundario} onPress={onCerrar}>
            <Text style={estilos.botonSecundarioTexto}>Cerrar</Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  hoja: {
    backgroundColor: colores.fondo,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '90%',
  },
  contenido: { padding: 16, gap: 8 },
  bloque: { gap: 8, marginTop: 8 },
})
