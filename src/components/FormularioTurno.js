import { useState } from 'react'
import { Text, TextInput } from 'react-native'
import { useApp } from '../context/AppContext'
import { ASIGNATURAS, HORA_APERTURA, HORA_CIERRE, USUARIOS } from '../data/datosIniciales'
import { turnoQueSolapa } from '../utils/turnos'
import { formatoHora, tramo } from '../utils/fechas'
import { confirmar } from '../utils/confirmar'
import { estilos } from '../estilos'
import HojaModal from './HojaModal'
import Opciones from './Opciones'
import Pulsable from './Pulsable'
import SelectorFecha from './SelectorFecha'
import Campo, { AvisoErrores } from './Campo'
import { nuevoId } from '../utils/id'

const DURACIONES = ['1 h', '2 h', '3 h', '4 h']
// Los profesores son los usuarios con ese rol: se eligen tocando su nombre, sin escribirlo
const PROFESORES = USUARIOS.filter((u) => u.rol === 'profesor').map((u) => u.nombre)

// turno = null para crear uno nuevo, o el turno que se edita.
// fechaInicial e inicioInicial: el día y la hora pulsados en el calendario, para un turno nuevo
export default function FormularioTurno({ turno, fechaInicial, inicioInicial = HORA_APERTURA, onCerrar }) {
  const { datos, actualizar } = useApp()
  const [asignatura, setAsignatura] = useState(turno?.asignatura ?? ASIGNATURAS[0])
  const [profesor, setProfesor] = useState(turno?.profesor ?? '')
  const [grupo, setGrupo] = useState(turno?.grupo ?? '')
  const [fecha, setFecha] = useState(turno?.fecha ?? fechaInicial)
  const [inicio, setInicio] = useState(turno?.inicio ?? inicioInicial)
  // Un turno nuevo dura 2 horas, o menos si antes empieza otra clase o cierra el laboratorio
  const [duracion, setDuracion] = useState(() => {
    if (turno) return turno.fin - turno.inicio
    const siguientes = datos.turnos.filter((t) => t.fecha === fechaInicial && t.inicio > inicioInicial)
    return Math.min(inicioInicial + 2, HORA_CIERRE, ...siguientes.map((t) => t.inicio)) - inicioInicial
  })
  // Un aviso por campo: profesor, grupo y horario
  const [errores, setErrores] = useState({})
  const fin = inicio + duracion

  // Al tocar un campo se quita su aviso
  const limpiar = (campo) => setErrores((e) => ({ ...e, [campo]: undefined }))

  const guardar = () => {
    const nuevosErrores = {}
    if (!profesor) nuevosErrores.profesor = 'Toca el profesor que da la clase.'
    if (!grupo.trim()) nuevosErrores.grupo = 'Escribe el grupo, por ejemplo A.'
    if (fin > HORA_CIERRE) {
      nuevosErrores.horario = `Termina a las ${formatoHora(fin)} y el laboratorio cierra a las ${formatoHora(HORA_CIERRE)}: acorta la duración o empieza antes.`
    }
    const nuevo = {
      id: turno?.id ?? nuevoId(),
      asignatura,
      profesor,
      grupo: grupo.trim(),
      fecha,
      inicio,
      fin,
    }
    const choca = turnoQueSolapa(datos.turnos, nuevo, turno?.id)
    if (!nuevosErrores.horario && choca) {
      nuevosErrores.horario = `Se solapa con ${choca.asignatura}, que ese día es de ${tramo(choca.inicio, choca.fin)}.`
    } else if (!nuevosErrores.horario && datos.reservas.some((r) => r.fecha === fecha && inicio <= r.hora && r.hora < fin)) {
      nuevosErrores.horario = 'Hay alumnos con reserva de acceso libre a esas horas: elige otras.'
    }
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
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
    <HojaModal onCerrar={onCerrar}>
      <Text style={estilos.titulo}>{turno ? 'Editar turno' : 'Nuevo turno'}</Text>

      <Text style={estilos.suave}>Asignatura</Text>
      <Opciones opciones={ASIGNATURAS} valor={asignatura} onCambiar={setAsignatura} />

      <Campo etiqueta="Profesor" error={errores.profesor}>
        <Opciones
          opciones={PROFESORES}
          valor={profesor}
          onCambiar={(nombre) => {
            setProfesor(nombre)
            limpiar('profesor')
          }}
        />
      </Campo>

      <Campo etiqueta="Grupo" error={errores.grupo}>
        <TextInput
          style={[estilos.input, errores.grupo && estilos.inputError]}
          value={grupo}
          onChangeText={(texto) => {
            setGrupo(texto)
            limpiar('grupo')
          }}
          placeholder="Por ejemplo, A"
        />
      </Campo>

      <Campo etiqueta="Fecha y hora" error={errores.horario}>
        <SelectorFecha
          fecha={fecha}
          inicio={inicio}
          fin={fin}
          ignorarTurno={turno?.id}
          onCambiar={(nuevaFecha, nuevoInicio) => {
            setFecha(nuevaFecha)
            setInicio(nuevoInicio)
            limpiar('horario')
          }}
        />
      </Campo>

      <Campo etiqueta="Duración">
        <Opciones
          opciones={DURACIONES}
          valor={`${duracion} h`}
          onCambiar={(texto) => {
            setDuracion(Number(texto.split(' ')[0]))
            limpiar('horario')
          }}
        />
      </Campo>

      <AvisoErrores errores={errores} />

      <Pulsable style={estilos.boton} onPress={guardar}>
        <Text style={estilos.botonTexto}>Guardar</Text>
      </Pulsable>
      {turno ? (
        <Pulsable style={estilos.botonPeligro} onPress={eliminar}>
          <Text style={estilos.botonPeligroTexto}>Eliminar turno</Text>
        </Pulsable>
      ) : null}
      <Pulsable style={estilos.botonSecundario} onPress={onCerrar}>
        <Text style={estilos.botonSecundarioTexto}>Cancelar</Text>
      </Pulsable>
    </HojaModal>
  )
}
