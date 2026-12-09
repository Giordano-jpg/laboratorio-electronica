import { useState } from 'react'
import { FlatList, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { DIAS, FRANJAS } from '../data/datosIniciales'
import FormularioTurno from '../components/FormularioTurno'
import { confirmar } from '../utils/confirmar'
import { colores, estilos } from '../estilos'
import Pulsable from '../components/Pulsable'

export default function Turnos() {
  const { rol, datos, restablecer } = useApp()
  const [formularioAbierto, setFormularioAbierto] = useState(false)
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null)

  const esAdmin = rol === 'admin'

  const abrirFormulario = (turno) => {
    setTurnoSeleccionado(turno)
    setFormularioAbierto(true)
  }

  // Turnos de un día, ordenados por franja
  const turnosDelDia = (dia) =>
    datos.turnos
      .filter((t) => t.dia === dia)
      .sort((a, b) => FRANJAS.indexOf(a.franja) - FRANJAS.indexOf(b.franja))

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={DIAS}
        keyExtractor={(dia) => dia}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          esAdmin ? (
            <View style={styles.cabecera}>
              <Pulsable style={estilos.boton} onPress={() => abrirFormulario(null)}>
                <Text style={estilos.botonTexto}>+ Nuevo turno</Text>
              </Pulsable>
              <Text style={estilos.suave}>Pulsa un turno para editarlo o eliminarlo.</Text>
            </View>
          ) : (
            <Text style={estilos.suave}>Solo el administrador puede crear o editar turnos.</Text>
          )
        }
        ListFooterComponent={
          esAdmin ? (
            <Pulsable
              style={[estilos.botonSecundario, styles.restablecer]}
              onPress={() =>
                confirmar(
                  'Restablecer datos',
                  'Se borrarán todos los cambios y se cargarán los datos de ejemplo.',
                  restablecer,
                  'Restablecer'
                )
              }
            >
              <Text style={estilos.botonSecundarioTexto}>Restablecer datos de ejemplo</Text>
            </Pulsable>
          ) : null
        }
        renderItem={({ item: dia }) => {
          const turnos = turnosDelDia(dia)
          return (
            <View style={styles.dia}>
              <Text style={estilos.titulo}>{dia}</Text>
              {turnos.length === 0 ? (
                <Text style={estilos.suave}>Sin turnos</Text>
              ) : (
                turnos.map((turno) => (
                  <Pulsable
                    key={turno.id}
                    style={estilos.tarjeta}
                    disabled={!esAdmin}
                    onPress={() => abrirFormulario(turno)}
                  >
                    <Text style={styles.franja}>{turno.franja}</Text>
                    <Text style={estilos.texto}>{turno.asignatura}</Text>
                    <Text style={estilos.suave}>
                      {turno.profesor} · Grupo {turno.grupo}
                    </Text>
                  </Pulsable>
                ))
              )}
            </View>
          )
        }}
      />

      {formularioAbierto && (
        <FormularioTurno turno={turnoSeleccionado} onCerrar={() => setFormularioAbierto(false)} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  cabecera: { gap: 8 },
  restablecer: { marginTop: 24 },
  dia: { marginTop: 12, gap: 6 },
  franja: { color: colores.primario, fontWeight: '600' },
})
