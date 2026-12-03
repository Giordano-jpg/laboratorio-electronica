import { useState } from 'react'
import { FlatList, Pressable, Text, View, StyleSheet } from 'react-native'
import { useApp } from '../context/AppContext'
import { DIAS, FRANJAS } from '../data/datosIniciales'
import FormularioTurno from '../components/FormularioTurno'
import { colores, estilos } from '../estilos'

export default function Turnos() {
  const { rol, datos } = useApp()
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
            <Pressable style={estilos.boton} onPress={() => abrirFormulario(null)}>
              <Text style={estilos.botonTexto}>+ Nuevo turno</Text>
            </Pressable>
          ) : (
            <Text style={estilos.suave}>Solo el administrador puede crear o editar turnos.</Text>
          )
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
                  <Pressable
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
                  </Pressable>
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
  dia: { marginTop: 12, gap: 6 },
  franja: { color: colores.primario, fontWeight: '600' },
})
