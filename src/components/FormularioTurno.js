import { useState } from 'react'
import { Modal, Pressable, ScrollView, Text, TextInput, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { ASIGNATURAS, DIAS, FRANJAS } from '../data/datosIniciales'
import { haySolape } from '../utils/turnos'
import { confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Opciones from './Opciones'

// turno = null para crear uno nuevo, o el turno que se edita
export default function FormularioTurno({ turno, onCerrar }) {
  const { datos, actualizar } = useApp()
  const [asignatura, setAsignatura] = useState(turno?.asignatura ?? ASIGNATURAS[0])
  const [profesor, setProfesor] = useState(turno?.profesor ?? '')
  const [grupo, setGrupo] = useState(turno?.grupo ?? '')
  const [dia, setDia] = useState(turno?.dia ?? DIAS[0])
  const [franja, setFranja] = useState(turno?.franja ?? FRANJAS[0])
  const [error, setError] = useState('')

  const guardar = () => {
    if (!profesor.trim() || !grupo.trim()) {
      setError('Rellena el profesor y el grupo')
      return
    }
    if (haySolape(datos.turnos, dia, franja, turno?.id)) {
      setError(`Ya hay un turno el ${dia} de ${franja}`)
      return
    }
    if (datos.reservas.some((r) => r.dia === dia && r.franja === franja)) {
      setError('Hay reservas de acceso libre en esa franja')
      return
    }
    const nuevo = {
      id: turno?.id ?? Date.now().toString(),
      asignatura,
      profesor: profesor.trim(),
      grupo: grupo.trim(),
      dia,
      franja,
    }
    actualizar('turnos', (turnos) =>
      turno ? turnos.map((t) => (t.id === turno.id ? nuevo : t)) : [...turnos, nuevo]
    )
    onCerrar()
  }

  const eliminar = () => {
    confirmar('Eliminar turno', '¿Seguro que quieres eliminarlo?', () => {
      actualizar('turnos', (turnos) => turnos.filter((t) => t.id !== turno.id))
      actualizar('asignaciones', (lista) => lista.filter((a) => a.refId !== turno.id))
      onCerrar()
    }, 'Eliminar')
  }

  return (
    <Modal animationType="slide" transparent onRequestClose={onCerrar}>
      <View style={styles.fondo}>
        <ScrollView style={styles.hoja} contentContainerStyle={styles.contenido}>
          <Text style={estilos.titulo}>{turno ? 'Editar turno' : 'Nuevo turno'}</Text>

          <Text style={estilos.suave}>Asignatura</Text>
          <Opciones opciones={ASIGNATURAS} valor={asignatura} onCambiar={setAsignatura} />

          <Text style={estilos.suave}>Profesor</Text>
          <TextInput style={estilos.input} value={profesor} onChangeText={setProfesor} placeholder="Nombre del profesor" />

          <Text style={estilos.suave}>Grupo</Text>
          <TextInput style={estilos.input} value={grupo} onChangeText={setGrupo} placeholder="Por ejemplo, A" />

          <Text style={estilos.suave}>Día</Text>
          <Opciones opciones={DIAS} valor={dia} onCambiar={setDia} />

          <Text style={estilos.suave}>Franja horaria</Text>
          <Opciones opciones={FRANJAS} valor={franja} onCambiar={setFranja} />

          {error ? <Text style={estilos.error}>{error}</Text> : null}

          <Pressable style={estilos.boton} onPress={guardar}>
            <Text style={estilos.botonTexto}>Guardar</Text>
          </Pressable>
          {turno ? (
            <Pressable style={estilos.botonPeligro} onPress={eliminar}>
              <Text style={estilos.botonPeligroTexto}>Eliminar turno</Text>
            </Pressable>
          ) : null}
          <Pressable style={estilos.botonSecundario} onPress={onCerrar}>
            <Text style={estilos.botonSecundarioTexto}>Cancelar</Text>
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
})
